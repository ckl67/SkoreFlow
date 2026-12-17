// cspell:ignore unverify
import fs from 'node:fs/promises';
import path from 'path';
import { beforeAll, describe, expect, it } from 'vitest';

import { login } from '../helpers/auth.js';
import { createComposer } from '../helpers/composer';
import {
  GetComposersPage,
  GetComposer,
  getComposerPicture,
} from '../helpers/composer';
import { updateComposer } from '../helpers/composer';

// ----------------------------------------------------------------------------
// LOCAL HELPER
// ----------------------------------------------------------------------------
function makeComposer(prefix = 'composer') {
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  return {
    name: `${prefix}-${id}`,
    externalURL: `https://test.local/${prefix}/${id}`,
    epoch: 'Classical',
  };
}

describe('🎼 Composer API - From the User Point of view', () => {
  let TOKEN_USER1: string;
  let TOKEN_ADMIN: string;
  let TOKEN_MODERATOR1: string;

  // ----------------------------------------------------------------------------
  // SETUP GLOBAL
  // ----------------------------------------------------------------------------

  beforeAll(async () => {
    let res;
    res = await login({
      email: 'admin@admin.com',
      password: 'skoreflow',
    });
    TOKEN_ADMIN = res.data.data!.token;

    res = await login({
      email: 'user1@test.com',
      password: 'password123',
    });
    TOKEN_USER1 = res.data.data!.token;

    res = await login({
      email: 'moderator1@test.com',
      password: 'password123',
    });
    TOKEN_MODERATOR1 = res.data.data!.token;
  });

  // ----------------------------------------------------------------------------
  // CREATE COMPOSER
  // ----------------------------------------------------------------------------
  it('should create a composer', async () => {
    const filePath = path.resolve(
      __dirname,
      '../resources/composers/Frédéric Chopin.png'
    );

    const composer = makeComposer('Chopin');

    const res = await createComposer(composer, filePath, TOKEN_USER1);

    expect(res.status).toBe(201);
    expect(res.data.data!.message).toBe('Composer created successfully');
  });

  // ----------------------------------------------------------------------------
  // SHOULD NOT CREATE COMPOSER BECAUSE ALREADY EXISTS
  // ----------------------------------------------------------------------------
  it('should not create a composer because already exists', async () => {
    const filePath = path.resolve(
      __dirname,
      '../resources/composers/Mozart.png'
    );

    const res = await createComposer(
      {
        name: 'Wolfgang Amadeus Mozart',
        externalURL: 'https://fr.wikipedia.org/wiki/Wolfgang_Amadeus_Mozart',
        epoch: 'Classical',
      },
      filePath,
      TOKEN_USER1
    );

    expect(res.status).toBe(409);

    expect(res.data.success).toBe(false);
    expect(res.data.error).toBeDefined();
    expect(res.data.error!.message).toBe('Composer already exists');
  });

  // ----------------------------------------------------------------------------
  // LIST COMPOSERS
  // ----------------------------------------------------------------------------

  it('should get default page of composers - for moderator', async () => {
    const res = await GetComposersPage({}, TOKEN_MODERATOR1);

    expect(res.status).toBe(200);
    expect(res.data.success).toBe(true);

    expect(res.data.data!.page).toBe(1);
    expect(res.data.data!.limit).toBe(10);

    expect(res.data.data!.composers.length).toBeGreaterThan(0);

    expect(res.data.data!.total_rows).toBeGreaterThan(0);
    expect(res.data.data!.total_pages).toBeGreaterThan(0);
  });

  it('should get default page of composers - for Normal User', async () => {
    const res = await GetComposersPage({}, TOKEN_USER1);

    expect(res.status).toBe(200);
    expect(res.data.success).toBe(true);

    expect(res.data.data!.page).toBe(1);
    expect(res.data.data!.limit).toBe(10);

    expect(res.data.data!.composers.length).toBeGreaterThan(0);

    expect(res.data.data!.total_rows).toBeGreaterThan(0);
    expect(res.data.data!.total_pages).toBeGreaterThan(0);
  });

  // ----------------------------------------------------------------------------

  it('should get first page of 50 composers', async () => {
    const res = await GetComposersPage(
      {
        page: 1,
        limit: 50,
      },
      TOKEN_USER1
    );

    expect(res.status).toBe(200);
    expect(res.data.success).toBe(true);

    expect(res.data.data!.page).toBe(1);
    expect(res.data.data!.limit).toBe(50);

    expect(res.data.data!.composers.length).toBeGreaterThan(0);

    expect(res.data.data!.total_rows).toBeGreaterThan(0);
    expect(res.data.data!.total_pages).toBeGreaterThan(0);
  });

  // ----------------------------------------------------------------------------

  it('should sort composers by id asc', async () => {
    const res = await GetComposersPage(
      {
        page: 1,
        limit: 10,
        sort: 'id asc',
      },
      TOKEN_USER1
    );

    expect(res.status).toBe(200);

    const composers = res.data.data!.composers;

    expect(composers.length).toBeGreaterThan(1);

    for (let i = 1; i < composers.length; i++) {
      expect(composers[i].id).toBeGreaterThan(composers[i - 1].id);
    }
  });

  // ----------------------------------------------------------------------------

  it('should sort composers by id desc', async () => {
    const res = await GetComposersPage(
      {
        page: 1,
        limit: 10,
        sort: 'id desc',
      },
      TOKEN_USER1
    );

    expect(res.status).toBe(200);

    const composers = res.data.data!.composers;

    expect(composers.length).toBeGreaterThan(1);

    for (let i = 1; i < composers.length; i++) {
      expect(composers[i].id).toBeLessThan(composers[i - 1].id);
    }
  });

  it('should sort composers by name asc', async () => {
    const res = await GetComposersPage(
      {
        page: 1,
        limit: 5,
        sort: 'name asc',
        used: true,
        isVerified: true,
      },
      TOKEN_USER1
    );

    expect(res.status).toBe(200);

    const composers = res.data.data!.composers;

    expect(composers.length).toBeGreaterThan(1);

    for (let i = 1; i < composers.length; i++) {
      const prevName = composers[i - 1].name;
      const currName = composers[i].name;

      expect(prevName.localeCompare(currName)).toBeLessThanOrEqual(0);
    }
  });

  // ----------------------------------------------------------------------------

  it('should fallback on invalid sort', async () => {
    const res = await GetComposersPage(
      {
        page: 1,
        limit: 10,
        sort: 'drop table composers',
      },
      TOKEN_USER1
    );

    expect(res.status).toBe(200);
    expect(res.data.success).toBe(true);
    expect(res.data.data!.composers.length).toBeGreaterThan(0);
  });

  // ----------------------------------------------------------------------------

  it('should paginate composers', async () => {
    const page1 = await GetComposersPage(
      {
        page: 1,
        limit: 2,
        sort: 'id asc',
      },
      TOKEN_USER1
    );

    const page2 = await GetComposersPage(
      {
        page: 2,
        limit: 2,
        sort: 'id asc',
      },
      TOKEN_USER1
    );

    expect(page1.status).toBe(200);
    expect(page2.status).toBe(200);

    expect(page1.data.data!.composers[0].id).not.toBe(
      page2.data.data!.composers[0].id
    );
  });

  // ----------------------------------------------------------------------------

  it('should reject composers page without token', async () => {
    const res = await GetComposersPage({}, '');

    expect(res.status).toBe(401);
  });

  // ----------------------------------------------------------------------------

  it('should get composers per name - SearchMode:contains ', async () => {
    const res = await GetComposersPage({ name: 'Beethoven' }, TOKEN_USER1);

    expect(res.status).toBe(200);
  });

  it('should no composer found with exact name', async () => {
    const res = await GetComposersPage(
      { name: 'Beethoven', searchMode: 'exact' },
      TOKEN_USER1
    );

    expect(res.status).toBe(200);
    expect(res.data.data?.message).equal(
      'no composer found with exact name: Beethoven'
    );
  });

  it('should get composers per name with Exact name', async () => {
    const res = await GetComposersPage(
      { name: 'Ludwig van Beethoven', searchMode: 'exact' },
      TOKEN_USER1
    );

    expect(res.status).toBe(200);
    expect(res.data.data?.message).equal('composers retrieved successfully');
  });

  // ----------------------------------------------------------------------------
  // LIST COMPOSER
  // ----------------------------------------------------------------------------

  it('should get one composer by id', async () => {
    const composerId = 1;

    const res = await GetComposer(composerId, TOKEN_USER1);

    expect(res.status).toBe(200);
    expect(res.data.success).toBe(true);

    console.log(res.data.data!.composer.id);
    expect(res.data.data!.composer.id).toBe(composerId);
  });

  // ----------------------------------------------------------------------------

  it('should return 404 for unknown composer', async () => {
    const res = await GetComposer(999999, TOKEN_ADMIN);

    expect(res.status).toBe(404);
  });

  // ----------------------------------------------------------------------------
  // UPDATE COMPOSER
  // Update of name is not authorized !!
  // ----------------------------------------------------------------------------

  it('should update a composer (Data) as moderator', async () => {
    const composer = makeComposer('Iron Maiden');

    const createRes = await createComposer(
      composer,
      path.resolve(__dirname, '../resources/composers/Iron Maiden.png'),
      TOKEN_USER1
    );

    const composerId = createRes.data.data!.id;

    const res = await updateComposer(
      composerId,
      {
        externalURL: 'https://updated.test',
        epoch: 'Romantic,Classic,Rock',
        isVerified: false,
      },
      undefined,
      TOKEN_MODERATOR1
    );

    expect(res.status).toBe(200);

    expect(res.data.data!.composer.id).toBe(composerId);
    expect(res.data.data!.composer.external_url).toBe('https://updated.test');
    expect(res.data.data!.composer.epoch).toContain('Romantic');
  });

  // ----------------------------------------------------------------------------
  // UPDATE COMPOSER + Picture
  // ----------------------------------------------------------------------------

  it('should update a composer (Data + Picture) as moderator', async () => {
    const composer = makeComposer('Frédéric Chopin');

    const createRes = await createComposer(
      composer,
      path.resolve(__dirname, '../resources/composers/Frédéric Chopin.png'),
      TOKEN_USER1
    );

    // 1. Retrieve composer
    const composerId = createRes.data.data!.id;

    // 2. Read original picture
    const pictureBefore = await getComposerPicture(
      composerId,
      TOKEN_MODERATOR1
    );

    console.log('Is Blob:', pictureBefore instanceof Blob);
    console.log('Is Buffer:', Buffer.isBuffer(pictureBefore));
    console.log('length:', pictureBefore?.length);
    expect(pictureBefore.length).toBeGreaterThan(0);

    // 3. Read new picture from disk
    const picturePath = path.resolve(
      __dirname,
      '../resources/composers/Frédéric Chopin Paint.png'
    );
    console.log('picturePath : ', picturePath);

    // 4. Update composer (data + picture)
    const res = await updateComposer(
      composerId,
      {
        externalURL: 'https://updated.test',
        epoch: 'Romantic,Classic,Rock',
        isVerified: true,
      },
      picturePath,
      TOKEN_MODERATOR1
    );

    expect(res.status).toBe(200);
    expect(res.data.data!.composer.id).toBe(composerId);
    expect(res.data.data!.composer.external_url).toBe('https://updated.test');
    expect(res.data.data!.composer.epoch).toContain('Romantic');

    // 5. Retrieve updated picture
    const pictureAfter = await getComposerPicture(composerId, TOKEN_MODERATOR1);
    expect(pictureAfter.length).toBeGreaterThan(0);

    // 6. Ensure the picture has actually changed
    expect(pictureBefore.equals(pictureAfter)).toBe(false);
  });

  // ----------------------------------------------------------------------------
  it('should verify a composer as admin', async () => {
    const composer = makeComposer('verify');

    const createRes = await createComposer(
      composer,
      path.resolve(__dirname, '../resources/composers/Frédéric Chopin.png'),
      TOKEN_USER1
    );

    const composerId = createRes.data.data!.id;

    const res = await updateComposer(
      composerId,
      {
        isVerified: true,
      },
      undefined,
      TOKEN_ADMIN
    );

    expect(res.status).toBe(200);
    expect(res.data.data!.composer.isVerified).toBe(true);
  });

  // ----------------------------------------------------------------------------

  it('should update from normal user but with verified false', async () => {
    const composer = makeComposer('forbidden');

    const createRes = await createComposer(
      composer,
      path.resolve(__dirname, '../resources/composers/Frédéric Chopin.png'),
      TOKEN_USER1
    );

    const composerId = createRes.data.data!.id;

    const res = await updateComposer(
      composerId,
      {
        isVerified: false,
      },
      undefined,
      TOKEN_USER1
    );
    expect(res.data.data?.composer.isVerified).toBe(false);
    expect(res.status).toBe(200);
  });

  // ----------------------------------------------------------------------------

  it('should return 404 when updating unknown composer', async () => {
    const res = await updateComposer(
      999999,
      {
        isVerified: false,
      },
      undefined,
      TOKEN_ADMIN
    );

    expect(res.status).toBe(404);
  });

  // ----------------------------------------------------------------------------

  it('should unverify a composer', async () => {
    const composer = makeComposer('verified');

    const createRes = await createComposer(
      composer,
      path.resolve(__dirname, '../resources/composers/Frédéric Chopin.png'),
      TOKEN_USER1
    );

    const composerId = createRes.data.data!.id;

    await updateComposer(
      composerId,
      {
        isVerified: true,
      },
      undefined,
      TOKEN_ADMIN
    );

    const res = await updateComposer(
      composerId,
      {
        isVerified: false,
      },
      undefined,
      TOKEN_ADMIN
    );

    expect(res.status).toBe(200);
    expect(res.data.data!.composer.isVerified).toBe(false);
  });

  // ----------------------------------------------------------------------------
  // ----------------------------------------------------------------------------
});
