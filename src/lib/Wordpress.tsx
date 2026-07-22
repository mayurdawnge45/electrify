import { GraphQLClient, gql } from 'graphql-request';

const endpoint = process.env.WP_API_URL;

const client = new GraphQLClient(endpoint);

export  async function getAllPosts() {
  const query = gql`
    query GetAllPosts {
      posts {
        nodes {
          title
          slug
          date
          excerpt
          featuredImage {
            node {
              sourceUrl
              altText
            }
          }
        }
      }
    }
  `;
  const data = await client.request(query);
  return data.posts.nodes;
}

 




