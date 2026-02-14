// Dynamic import so Pinecone is only loaded at runtime (avoids ETIMEDOUT during next build)
let pineconeClient: InstanceType<Awaited<typeof import('@pinecone-database/pinecone')['Pinecone']>> | null = null;

export async function getPineconeIndex() {
  if (!pineconeClient) {
    const { Pinecone } = await import('@pinecone-database/pinecone');
    const apiKey = process.env.PINECONE_API_KEY;
    if (!apiKey) {
      throw new Error('PINECONE_API_KEY is not set');
    }
    pineconeClient = new Pinecone({ apiKey });
  }
  const indexName = process.env.PINECONE_INDEX_NAME ?? 'docbot';
  return pineconeClient.Index(indexName);
}

export async function queryPinecone(
  _query: string,
  _deptId: string,
  _resultCount?: number,
  _useRecencyBias?: boolean,
  _semanticWeight?: number,
  _keywordWeight?: number
) {
  const index = await getPineconeIndex();
  const namespace = index.namespace(_deptId);
  const queryEmbed = new Array(1536).fill(0);
  const result = await namespace.query({
    vector: queryEmbed,
    topK: _resultCount ?? 5,
    includeMetadata: true,
  });
  return result.matches ?? [];
}
