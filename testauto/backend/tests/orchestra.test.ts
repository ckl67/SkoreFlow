import { describe, it, expect, beforeAll } from 'vitest';

import { login } from '../helpers/auth.js';
import { createOrchestra, addOrchestraMember } from '../helpers/orchestra.js';

// ----------------------------------------------------------------------------
// TYPE
// ----------------------------------------------------------------------------
type TestUser = {
  username: string;
  email: string;
  password: string;
};

type TestOrchestra = {
  name: string;
};
// ----------------------------------------------------------------------------
// LOCAL HELPER
// ----------------------------------------------------------------------------

function makeUser(prefix = 'user'): TestUser {
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  return {
    username: `${prefix}-${id}`,
    email: `${prefix}-${id}@test.com`,
    password: 'password123',
  };
}

function makeOrchestraName(prefix: string): TestOrchestra {
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  return {
    name: `${prefix}-${id}`,
  };
}

describe('Orchestra Tests', () => {
  let TOKEN_ADMIN: string;
  let TOKEN_USER1: string;
  let TOKEN_CONDUCTOR1: string;
  let TOKEN_CONDUCTOR2: string;

  // ------------
  // users Ref
  // ------------
  // uidAdmin      uint32 = 1
  // uidDemo       uint32 = 2
  let UID_User1: number = 3;
  let UID_User2: number = 4;
  let UID_User3: number = 5;
  //let UID_User4: number = Not exist;
  //let UID_User4: number = Not exist;
  let UID_User6: number = 6;
  let UID_User7: number = 7;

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
      email: 'conductor1@test.com',
      password: 'password123',
    });
    TOKEN_CONDUCTOR1 = res.data.data!.token;

    res = await login({
      email: 'conductor2@test.com',
      password: 'password123',
    });
    TOKEN_CONDUCTOR2 = res.data.data!.token;
  });

  // ----------------------------------------------------------------------------
  // CREATE ORCHESTRA
  // ----------------------------------------------------------------------------
  it('should create a orchestra', async () => {
    const orchestra = makeOrchestraName('Symphonic 1');

    const res = await createOrchestra(orchestra, TOKEN_CONDUCTOR1);

    expect(res.status).toBe(201);
    expect(res.data.data!.message).toBe('Orchestra created successfully');
  });

  // ----------------------------------------------------------------------------
  // SHOULD NOT CREATE A ORCHESTRA BECAUSE USER NOT AUTHORIZED
  // ----------------------------------------------------------------------------
  it('should not create a orchestra because user not authorized', async () => {
    //
    const orchestra = makeOrchestraName('Symphonic 1');
    const res = await createOrchestra(orchestra, TOKEN_USER1);
    expect(res.status).toBe(403);
  });

  // ----------------------------------------------------------------------------
  // SHOULD ADD A MUSICIAN TO AN ORCHESTRA
  // ----------------------------------------------------------------------------

  it('should add a musician to an orchestra', async () => {
    // Create Orchestra
    const orchestra = makeOrchestraName('Groupe Chris');

    const res = await createOrchestra(orchestra, TOKEN_CONDUCTOR1);
    expect(res.status).toBe(201);
    expect(res.data.data?.message).toBe('Orchestra created successfully');

    const orchestraId = res.data.data?.id;
    if (!orchestraId) {
      throw new Error('Missing orchestra id in createOrchestra response');
    }

    let addRes = await addOrchestraMember(
      orchestraId,
      { memberId: UID_User1 },
      TOKEN_CONDUCTOR1
    );
    expect(addRes.status).toBe(200);

    addRes = await addOrchestraMember(
      orchestraId,
      { memberId: UID_User2 },
      TOKEN_CONDUCTOR1
    );
    expect(addRes.status).toBe(200);
  });

  // ----------------------------------------------------------------------------
  // SHOULD NOT ADD THEN MUSICIAN TO AN ORCHESTRA
  // ----------------------------------------------------------------------------

  it('should not add the same musician to an orchestra', async () => {
    // Create Orchestra
    const orchestra = makeOrchestraName('Groupe Chris');

    const res = await createOrchestra(orchestra, TOKEN_CONDUCTOR2);
    expect(res.status).toBe(201);
    expect(res.data.data?.message).toBe('Orchestra created successfully');

    const orchestraId = res.data.data?.id;
    if (!orchestraId) {
      throw new Error('Missing orchestra id in createOrchestra response');
    }

    let addRes = await addOrchestraMember(
      orchestraId,
      { memberId: UID_User1 },
      TOKEN_CONDUCTOR2
    );
    expect(addRes.status).toBe(200);
    expect(addRes.data.data?.message).toBe(
      'Member added to orchestra successfully'
    );

    addRes = await addOrchestraMember(
      orchestraId,
      { memberId: UID_User1 },
      TOKEN_CONDUCTOR2
    );
    expect(addRes.status).toBe(200);
    expect(addRes.data.data?.message).toBe(
      'Member already exists in orchestra'
    );
  });

  // ----------------------------------------------------------------------------
  // ----------------------------------------------------------------------------
});
