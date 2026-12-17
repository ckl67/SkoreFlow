// --------------------------------------------------------------------------------
// HELPERS
// --------------------------------------------------------------------------------
import FormData from 'form-data';
import fs from 'fs';

import { API_URL } from '../config.js';
import { request, apiBinaryRequest } from './api.js';

import {
  CreateComposerPayload,
  CreateComposerResponse,
} from '../../../shared/types/composer';
import {
  GetComposersPageRequest,
  GetComposersPageResponse,
  GetComposerResponse,
} from '../../../shared/types/composer';

import {
  UpdateComposerRequestPayload,
  UpdateComposerResponse,
} from '../../../shared/types/composer';

// --------------------------------------------------------------------------------
// Create Composer
// Usage in Vitest
// const res = await CreateComposer(...)
// --------------------------------------------------------------------------------
async function createComposer(
  { name, externalURL, epoch }: CreateComposerPayload,
  filePath: string,
  token: string
) {
  if (!name) {
    throw new Error('name is required');
  }

  const formData = new FormData();

  formData.append('name', name);
  formData.append('uploadFile', fs.createReadStream(filePath));

  if (externalURL) {
    formData.append('externalURL', externalURL);
  }

  if (epoch) {
    formData.append('epoch', epoch);
  }

  // In function request :
  //    headers: {
  //      ...(token ? { Authorization: `Bearer ${token}` } : {}),
  //      ...(headers || {}),
  // We will construct
  //    Authorization: Bearer xxx
  //    Content-Type: multipart/form-data; boundary=
  const res = await request<CreateComposerResponse>(
    'POST',
    `${API_URL}/composers`,
    {
      token,
      data: formData,
      headers: formData.getHeaders(),
    }
  );

  console.log('\n Composer Creation response:', res.status, res.data);

  return res;
}

// --------------------------------------------------------------------------------
// GetComposersPage
// --------------------------------------------------------------------------------
//  {}, parameter optional --> Must be placed at the second rang
//  const res = await GetComposersPage(TOKEN_composers);
//  Or {}, parameter optional --> first rang
//
async function GetComposersPage(
  {
    page = 1,
    limit = 10,
    sort = 'id asc',
    searchMode = 'contains',
    name,
    used,
    isVerified,
  }: GetComposersPageRequest = {},
  token: string
) {
  const params = new URLSearchParams();

  if (page !== undefined) params.append('page', String(page));
  if (limit !== undefined) params.append('limit', String(limit));
  if (sort) params.append('sort', sort);
  if (searchMode) params.append('searchMode', searchMode);
  if (name) params.append('name', name);
  if (used !== undefined) params.append('used', String(isVerified));
  if (isVerified !== undefined) params.append('isVerified', String(isVerified));

  const url =
    params.toString().length > 0
      ? `${API_URL}/composers?${params.toString()}`
      : `${API_URL}/composers`;

  const res = await request<GetComposersPageResponse>('GET', url, {
    token,
  });

  console.log('\n composers Get Composers Page response:', res.status);
  console.dir(res.data, { depth: null, colors: true });

  return res;
}

// --------------------------------------------------------------------------------

// Unique response
async function GetComposer(ComposerId: number, token: string) {
  const res = await request<GetComposerResponse>(
    'GET',
    `${API_URL}/composers/${ComposerId}`,
    {
      token,
    }
  );

  console.log('\n composers User response:', res.status, res.data);
  return res;
}

// search within a paginated list.
// Could theoretically return several results
async function getComposersByName(ComposerName: string, token: string) {
  const res = await request<GetComposersPageResponse>(
    'GET',
    `${API_URL}/composers?name=${ComposerName}`,
    {
      token,
    }
  );

  console.log('\nComposers User response:', res.status);
  console.dir(res.data, { depth: null, colors: true });
  return res;
}

// --------------------------------------------------------------------------------
// Pictures
// --------------------------------------------------------------------------------

export async function getComposerPicture(id: number, token: string) {
  if (token) {
    const blob = await apiBinaryRequest(
      'GET',
      `${API_URL}/composers/${id}/picture`,
      token
    );
    return blob;
  }
  const blob = await apiBinaryRequest('GET', `/demo/composers/${id}/picture`);
  return blob;
}

export async function getComposerThumbnail(id: number, token: string) {
  if (token) {
    const blob = await apiBinaryRequest(
      'GET',
      `${API_URL}/composers/${id}/thumbnail`,
      token
    );
    return blob;
  }
  const blob = await apiBinaryRequest('GET', `/demo/composers/${id}/thumbnail`);
  return blob;
}

// --------------------------------------------------------------------------------
// Update Composer
// --------------------------------------------------------------------------------
async function updateComposer(
  ComposerId: number,
  { externalURL, epoch, isVerified }: UpdateComposerRequestPayload,
  filePath: string | undefined,
  token: string
) {
  const formData = new FormData();

  if (filePath) {
    formData.append('uploadFile', fs.createReadStream(filePath));
  }

  if (isVerified !== undefined) {
    formData.append('isVerified', String(isVerified));
  }

  if (externalURL) {
    formData.append('externalURL', externalURL);
  }

  if (epoch) {
    formData.append('epoch', epoch);
  }

  console.log(
    '\n Composer Update request:',
    'externalURL:',
    externalURL,
    'epoch:',
    epoch,
    'isVerified:',
    isVerified,
    'filePath:',
    filePath
  );

  // In function request :
  //    headers: {
  //      ...(token ? { Authorization: `Bearer ${token}` } : {}),
  //      ...(headers || {}),
  // We will construct
  //    Authorization: Bearer xxx
  //    Content-Type: multipart/form-data; boundary=
  const res = await request<UpdateComposerResponse>(
    'PUT',
    `${API_URL}/composers/${ComposerId}`,
    {
      token,
      data: formData,
      headers: formData.getHeaders(),
    }
  );

  console.log('\n Composer Update response:', res.status, res.data);

  return res;
}

// --------------------------------------------------------------------------------
// EXPORT (ESM)
// --------------------------------------------------------------------------------

export {
  createComposer,
  getComposersByName,
  GetComposersPage,
  GetComposer,
  updateComposer,
};
