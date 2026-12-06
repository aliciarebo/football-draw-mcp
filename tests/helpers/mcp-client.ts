import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';
import { fileURLToPath } from 'node:url';

export async function createTestClient(): Promise<Client> {
  const client = new Client({
    name: 'football-draw-test-client',
    version: '1.0.0',
  });

  const serverPath = fileURLToPath(
    new URL('../../dist/index.js', import.meta.url),
  );

  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [serverPath],
  });

  await client.connect(transport);

  return client;
}
