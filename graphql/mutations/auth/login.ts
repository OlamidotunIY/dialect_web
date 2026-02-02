import { gql } from '@apollo/client';

export const LOGIN_USER = gql`
  mutation LoginUser($email: String!, $password: String!) {
    login(loginInput: { email: $email, password: $password }) {
      user {
        email
        id
        fullname
        enabledAI
        defaultWorkspaceId
        preferredLanguage
        twoFactorEnabled
        voice_id
        picture
        twoFactorSecret
        twoFactorSecretAnswer
        workspaces {
          id
          workspace {
            id
            name
            logo
          }
          role {
            id
            name
          }
        }
      }
    }
  }
`;