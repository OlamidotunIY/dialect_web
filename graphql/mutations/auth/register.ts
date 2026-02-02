import { gql } from "@apollo/client";

export const REGISTER_USER = gql`
  mutation RegisterUser(
    $fullname: String!
    $email: String!
    $password: String!
    $confirmPassword: String!
  ) {
    register(
      registerInput: {
        fullname: $fullname
        email: $email
        password: $password
        confirmPassword: $confirmPassword
      }
    ) {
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
            name
            id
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
