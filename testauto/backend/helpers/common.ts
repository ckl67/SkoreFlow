export const sleep = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

/**
 * withUserStorageDir :
 * Complete path .../user-/... with the useriD
 *  * withUserStorageDir('users/user-.png',3)
 *    * Input : users/user-.png
 *    * Output : users/user-3.png
 * @param filePath
 * @param userId
 * @returns
 */
export function withUserStorageDir(filePath: string, userId: number): string {
  return filePath
    .split('/')
    .map((segment) =>
      segment.startsWith('user-') ? `user-${userId}` : segment
    )
    .join('/');
}
