// --------------------------------------------------------------------------------
// HELPERS
// --------------------------------------------------------------------------------
import FormData from 'form-data';
import fs from 'fs';

import { API_URL } from '../config.js';
import { request, apiBinaryRequest } from './api.js';

import {
  CreateOrchestraRequest,
  CreateOrchestraResponse,
  AddOrchestraMemberRequest,
  AddOrchestraMemberResponse,
} from '../../../shared/types/orchestra.js';

// --------------------------------------------------------------------------------
// Create Orchestra
// --------------------------------------------------------------------------------
export async function createOrchestra(
  data: CreateOrchestraRequest,
  token: string
) {
  // TypeScript exists only on compilation, it is a security to keep this check
  if (!data.name) {
    throw new Error('Missing required fields: name');
  }

  const res = await request<CreateOrchestraResponse>(
    'POST',
    `${API_URL}/orchestras`,
    {
      token,
      data,
    }
  );

  console.log('\n Orchestra Creation response:', res.status, res.data);

  return res;
}

// --------------------------------------------------------------------------------
// Add Orchestra Member
// --------------------------------------------------------------------------------
/**
 * Add a member to an existing orchestra.
 * @param id Id of the Orchestra
 * @param data uid of the member to add to Orchestra
 * @param token
 * @returns
 */
export async function addOrchestraMember(
  id: string,
  data: AddOrchestraMemberRequest,
  token: string
) {
  // Runtime guard since TypeScript types disappear at runtime
  if (!data.memberId || !id) {
    throw new Error('Missing required fields: Orchestra id or user id');
  }

  const res = await request<AddOrchestraMemberResponse>(
    'POST',
    `${API_URL}/orchestras/${id}/members`,
    {
      token,
      data,
    }
  );

  console.log('\n Add Orchestra Member response:', res.status, res.data);

  return res;
}
