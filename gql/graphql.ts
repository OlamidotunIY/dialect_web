/* eslint-disable */
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = T | null | undefined;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  /** A date-time string at UTC, such as 2019-12-03T09:54:33Z, compliant with the date-time format. */
  DateTime: { input: any; output: any; }
  /** The `Upload` scalar type represents a file upload. */
  Upload: { input: any; output: any; }
};

export type Activity = {
  __typename?: 'Activity';
  createdAt: Scalars['DateTime']['output'];
  description: Scalars['String']['output'];
  id: Scalars['String']['output'];
  project: Project;
  stream: Stream;
  task: Task;
  type: ActivityType;
  updatedAt: Scalars['DateTime']['output'];
  user: User;
  workspace: Workspace;
};

export enum ActivityType {
  ChannelCreated = 'CHANNEL_CREATED',
  ChannelDeleted = 'CHANNEL_DELETED',
  ChannelUpdated = 'CHANNEL_UPDATED',
  CommentCreated = 'COMMENT_CREATED',
  CommentDeleted = 'COMMENT_DELETED',
  CommentUpdated = 'COMMENT_UPDATED',
  JoinedChannel = 'JOINED_CHANNEL',
  JoinedStream = 'JOINED_STREAM',
  LeftChannel = 'LEFT_CHANNEL',
  LeftStream = 'LEFT_STREAM',
  ProjectCreated = 'PROJECT_CREATED',
  ProjectDeleted = 'PROJECT_DELETED',
  ProjectUpdated = 'PROJECT_UPDATED',
  StreamCreated = 'STREAM_CREATED',
  StreamDeleted = 'STREAM_DELETED',
  StreamUpdated = 'STREAM_UPDATED',
  TaskAddChecklistItem = 'TASK_ADD_CHECKLIST_ITEM',
  TaskAddDependency = 'TASK_ADD_DEPENDENCY',
  TaskAddLabel = 'TASK_ADD_LABEL',
  TaskAssignUser = 'TASK_ASSIGN_USER',
  TaskCheckChecklistItem = 'TASK_CHECK_CHECKLIST_ITEM',
  TaskCompleted = 'TASK_COMPLETED',
  TaskCreated = 'TASK_CREATED',
  TaskCreateSubtask = 'TASK_CREATE_SUBTASK',
  TaskDeleted = 'TASK_DELETED',
  TaskDeleteSubtask = 'TASK_DELETE_SUBTASK',
  TaskReassignUser = 'TASK_REASSIGN_USER',
  TaskRemoveChecklistItem = 'TASK_REMOVE_CHECKLIST_ITEM',
  TaskRemoveDependency = 'TASK_REMOVE_DEPENDENCY',
  TaskRemoveLabel = 'TASK_REMOVE_LABEL',
  TaskSetDescription = 'TASK_SET_DESCRIPTION',
  TaskSetDueDate = 'TASK_SET_DUE_DATE',
  TaskSetPriority = 'TASK_SET_PRIORITY',
  TaskSetReporter = 'TASK_SET_REPORTER',
  TaskSetStatus = 'TASK_SET_STATUS',
  TaskUnassignUser = 'TASK_UNASSIGN_USER',
  TaskUncheckChecklistItem = 'TASK_UNCHECK_CHECKLIST_ITEM',
  TaskUpdated = 'TASK_UPDATED',
  TeamCreated = 'TEAM_CREATED',
  TeamDeleted = 'TEAM_DELETED',
  TeamUpdated = 'TEAM_UPDATED',
  UserInvited = 'USER_INVITED',
  UserJoined = 'USER_JOINED',
  UserLeft = 'USER_LEFT',
  UserRemoved = 'USER_REMOVED',
  WorkspaceCreated = 'WORKSPACE_CREATED',
  WorkspaceDeleted = 'WORKSPACE_DELETED',
  WorkspaceInvited = 'WORKSPACE_INVITED',
  WorkspaceRemoved = 'WORKSPACE_REMOVED',
  WorkspaceUpdated = 'WORKSPACE_UPDATED'
}

export type Board = {
  __typename?: 'Board';
  columns: Array<Column>;
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['String']['output'];
  issueTypes: Array<IssueType>;
  name: Scalars['String']['output'];
  project: Project;
  projectId: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type Card = {
  __typename?: 'Card';
  Column?: Maybe<Column>;
  columnId?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['DateTime']['output'];
  done: Scalars['Boolean']['output'];
  dueDate?: Maybe<Scalars['DateTime']['output']>;
  id: Scalars['String']['output'];
  issue: Task;
  issueId: Scalars['String']['output'];
  priority: Scalars['Float']['output'];
  sprint?: Maybe<Sprint>;
  sprintId?: Maybe<Scalars['String']['output']>;
};

export type ChecklistItem = {
  __typename?: 'ChecklistItem';
  content: Scalars['String']['output'];
  id: Scalars['String']['output'];
  isDone: Scalars['Boolean']['output'];
  task: Task;
  taskId: Scalars['String']['output'];
};

export type Column = {
  __typename?: 'Column';
  board: Board;
  boardId: Scalars['String']['output'];
  cards: Array<Card>;
  id: Scalars['String']['output'];
  isInitial: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  status?: Maybe<Status>;
  statusId?: Maybe<Scalars['String']['output']>;
};

export type CreateTaskDto = {
  description: Scalars['String']['input'];
  projectId: Scalars['String']['input'];
  sprintId?: InputMaybe<Scalars['ID']['input']>;
};

export type Dependency = {
  __typename?: 'Dependency';
  dependsOn: Scalars['String']['output'];
  dependsOnTask: Task;
  id: Scalars['String']['output'];
  task: Task;
  taskId: Scalars['String']['output'];
};

export type IssueType = {
  __typename?: 'IssueType';
  Board?: Maybe<Board>;
  boardId?: Maybe<Scalars['String']['output']>;
  iconUrl: Scalars['String']['output'];
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
};

export type LoginDto = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
};

export type LoginResponse = {
  __typename?: 'LoginResponse';
  user?: Maybe<User>;
};

export type Message = {
  __typename?: 'Message';
  channelId: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['String']['output'];
  imageUrl: Scalars['String']['output'];
  isEdited: Scalars['Boolean']['output'];
  isPinned: Scalars['Boolean']['output'];
  text: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
  userId: Scalars['String']['output'];
  voiceMessageUrl: Scalars['String']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  addChecklistItem: ChecklistItem;
  addDependency: Dependency;
  addMemberToTeam: Team;
  addMembers: Workspace;
  addMembersToStream: Stream;
  assignTask: Task;
  createProject: Project;
  createRole: Role;
  createStream: Stream;
  createSubTask: Task;
  createTask: Task;
  createTeam: Team;
  createWorkspace: Workspace;
  deleteMessage: Message;
  deleteStream: Stream;
  deleteTask: Task;
  deleteTeam: Team;
  deleteWorkspace: Workspace;
  inviteMembers: Workspace;
  login: LoginResponse;
  logout: Scalars['Boolean']['output'];
  markCheckListItemAsComplete: ChecklistItem;
  markCheckListItemAsIncomplete: ChecklistItem;
  pinMessage: Message;
  reassignTask: Task;
  refreshToken: Scalars['String']['output'];
  register: RegisterResponse;
  removeChecklistItem: ChecklistItem;
  removeDependency: Dependency;
  removeMemberFromStream: Stream;
  removeMemberFromTeam: Team;
  removeMembers: Workspace;
  sendMessage: Message;
  setDefaultWorkspace: User;
  updateMessage: Message;
  updateProfile: User;
  updateRole: Role;
  updateTask: Task;
  updateWorkspace: Workspace;
};


export type MutationAddChecklistItemArgs = {
  description: Scalars['String']['input'];
  taskId: Scalars['String']['input'];
};


export type MutationAddDependencyArgs = {
  dependsOn: Scalars['String']['input'];
  taskId: Scalars['String']['input'];
};


export type MutationAddMemberToTeamArgs = {
  teamId: Scalars['String']['input'];
  userId: Scalars['String']['input'];
};


export type MutationAddMembersArgs = {
  data: AddMemberDto;
};


export type MutationAddMembersToStreamArgs = {
  streamId: Scalars['String']['input'];
  userIds: Array<Scalars['String']['input']>;
};


export type MutationAssignTaskArgs = {
  assigneeId: Scalars['String']['input'];
  taskId: Scalars['String']['input'];
};


export type MutationCreateProjectArgs = {
  data: CreateProjectDto;
};


export type MutationCreateRoleArgs = {
  data: CreateRolesDto;
  workspaceId: Scalars['String']['input'];
};


export type MutationCreateStreamArgs = {
  data: CreateStreamDto;
};


export type MutationCreateSubTaskArgs = {
  description: Scalars['String']['input'];
  taskId: Scalars['String']['input'];
};


export type MutationCreateTaskArgs = {
  data: CreateTaskDto;
};


export type MutationCreateTeamArgs = {
  data: CreateTeamDto;
};


export type MutationCreateWorkspaceArgs = {
  logo?: InputMaybe<Scalars['Upload']['input']>;
  name: Scalars['String']['input'];
};


export type MutationDeleteMessageArgs = {
  messageId: Scalars['String']['input'];
};


export type MutationDeleteStreamArgs = {
  id: Scalars['String']['input'];
};


export type MutationDeleteTaskArgs = {
  id: Scalars['String']['input'];
};


export type MutationDeleteTeamArgs = {
  teamId: Scalars['String']['input'];
};


export type MutationDeleteWorkspaceArgs = {
  id: Scalars['String']['input'];
};


export type MutationInviteMembersArgs = {
  data: InviteMembersDto;
};


export type MutationLoginArgs = {
  loginInput: LoginDto;
};


export type MutationMarkCheckListItemAsCompleteArgs = {
  id: Scalars['String']['input'];
};


export type MutationMarkCheckListItemAsIncompleteArgs = {
  id: Scalars['String']['input'];
};


export type MutationPinMessageArgs = {
  messageId: Scalars['String']['input'];
};


export type MutationReassignTaskArgs = {
  assigneeId: Scalars['String']['input'];
  taskId: Scalars['String']['input'];
};


export type MutationRegisterArgs = {
  registerInput: RegisterDto;
};


export type MutationRemoveChecklistItemArgs = {
  id: Scalars['String']['input'];
};


export type MutationRemoveDependencyArgs = {
  id: Scalars['String']['input'];
};


export type MutationRemoveMemberFromStreamArgs = {
  streamId: Scalars['String']['input'];
};


export type MutationRemoveMemberFromTeamArgs = {
  teamId: Scalars['String']['input'];
  userId: Scalars['String']['input'];
};


export type MutationRemoveMembersArgs = {
  userId: Scalars['String']['input'];
  workspaceId: Scalars['String']['input'];
};


export type MutationSendMessageArgs = {
  data: SendMessageDto;
  file?: InputMaybe<Scalars['Upload']['input']>;
  voiceMessage?: InputMaybe<Scalars['Upload']['input']>;
};


export type MutationSetDefaultWorkspaceArgs = {
  workspaceId: Scalars['String']['input'];
};


export type MutationUpdateMessageArgs = {
  messageId: Scalars['String']['input'];
  text: Scalars['String']['input'];
};


export type MutationUpdateProfileArgs = {
  file?: InputMaybe<Scalars['Upload']['input']>;
  fullname: Scalars['String']['input'];
};


export type MutationUpdateRoleArgs = {
  data: CreateRolesDto;
  id: Scalars['String']['input'];
};


export type MutationUpdateTaskArgs = {
  data: CreateTaskDto;
  id: Scalars['String']['input'];
};


export type MutationUpdateWorkspaceArgs = {
  aiEnabled?: InputMaybe<Scalars['Boolean']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['String']['input'];
  inviteLinkActive?: InputMaybe<Scalars['Boolean']['input']>;
  logo?: InputMaybe<Scalars['Upload']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  teamSize?: InputMaybe<Scalars['Float']['input']>;
};

export type Permission = {
  __typename?: 'Permission';
  Role?: Maybe<Role>;
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
  resourceType: ResourceType;
  roleId?: Maybe<Scalars['String']['output']>;
  value: Scalars['Boolean']['output'];
};

export type Project = {
  __typename?: 'Project';
  Board?: Maybe<Board>;
  Sprints?: Maybe<Array<Sprint>>;
  createdAt: Scalars['DateTime']['output'];
  description?: Maybe<Scalars['String']['output']>;
  dueDate?: Maybe<Scalars['DateTime']['output']>;
  id: Scalars['String']['output'];
  logo: Scalars['String']['output'];
  name: Scalars['String']['output'];
  priority: Scalars['String']['output'];
  progress?: Maybe<Scalars['Float']['output']>;
  startDate?: Maybe<Scalars['DateTime']['output']>;
  status: Scalars['String']['output'];
  stream: Stream;
  streamId: Scalars['String']['output'];
  tasks: Array<Task>;
  team?: Maybe<Team>;
  updatedAt: Scalars['DateTime']['output'];
};

export type Query = {
  __typename?: 'Query';
  activities: Array<Activity>;
  getBacklogData: Array<Card>;
  getBoard: Board;
  getMessages: Array<Message>;
  getProjectActivities: Activity;
  getStream: Stream;
  getStreamActivities: Activity;
  getStreamMembers: Array<Stream>;
  getStreams: Array<Stream>;
  getSummary: Summary;
  getTaskActivities: Activity;
  getTaskById: Task;
  getTasks: Array<Task>;
  getTeam: Team;
  getTeams: Array<Team>;
  getWorkspaceActivities: Activity;
  hello: Scalars['String']['output'];
  me: User;
  project: Project;
  projects: Array<Project>;
  role: Role;
  roles: Array<Role>;
};


export type QueryActivitiesArgs = {
  userId: Scalars['String']['input'];
};


export type QueryGetBacklogDataArgs = {
  projectId: Scalars['String']['input'];
};


export type QueryGetBoardArgs = {
  projectId: Scalars['String']['input'];
};


export type QueryGetMessagesArgs = {
  channelId: Scalars['String']['input'];
};


export type QueryGetProjectActivitiesArgs = {
  projectId: Scalars['String']['input'];
};


export type QueryGetStreamArgs = {
  streamId: Scalars['String']['input'];
};


export type QueryGetStreamActivitiesArgs = {
  streamId: Scalars['String']['input'];
};


export type QueryGetStreamMembersArgs = {
  streamId: Scalars['String']['input'];
};


export type QueryGetStreamsArgs = {
  workspaceId: Scalars['String']['input'];
};


export type QueryGetSummaryArgs = {
  projectId: Scalars['String']['input'];
};


export type QueryGetTaskActivitiesArgs = {
  taskId: Scalars['String']['input'];
};


export type QueryGetTaskByIdArgs = {
  id: Scalars['String']['input'];
};


export type QueryGetTasksArgs = {
  projectId: Scalars['String']['input'];
};


export type QueryGetTeamArgs = {
  teamId: Scalars['String']['input'];
};


export type QueryGetTeamsArgs = {
  streamId: Scalars['String']['input'];
};


export type QueryGetWorkspaceActivitiesArgs = {
  workspaceId: Scalars['String']['input'];
};


export type QueryProjectArgs = {
  projectId: Scalars['String']['input'];
};


export type QueryProjectsArgs = {
  streamName: Scalars['String']['input'];
  workspaceId: Scalars['String']['input'];
};


export type QueryRoleArgs = {
  id: Scalars['String']['input'];
};


export type QueryRolesArgs = {
  workspaceId: Scalars['String']['input'];
};

export type RegisterDto = {
  confirmPassword: Scalars['String']['input'];
  email: Scalars['String']['input'];
  fullname: Scalars['String']['input'];
  inviteToken?: InputMaybe<Scalars['String']['input']>;
  password: Scalars['String']['input'];
};

export type RegisterResponse = {
  __typename?: 'RegisterResponse';
  user?: Maybe<User>;
};

export enum ResourceType {
  Channel = 'CHANNEL',
  Project = 'PROJECT',
  Stream = 'STREAM',
  Task = 'TASK',
  Team = 'TEAM',
  Workspace = 'WORKSPACE'
}

export type Role = {
  __typename?: 'Role';
  Permissions: Array<Permission>;
  description: Scalars['String']['output'];
  id: Scalars['String']['output'];
  logo: Scalars['String']['output'];
  name: Scalars['String']['output'];
  workspace: Workspace;
  workspaceId: Scalars['String']['output'];
  workspaceMembers: Array<WorkspaceMember>;
};

export type Sprint = {
  __typename?: 'Sprint';
  cards: Array<Card>;
  createdAt: Scalars['DateTime']['output'];
  endDate: Scalars['DateTime']['output'];
  goal?: Maybe<Scalars['String']['output']>;
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
  project: Project;
  projectId: Scalars['String']['output'];
  startDate: Scalars['DateTime']['output'];
  state: SprintState;
  status: Scalars['String']['output'];
};

export enum SprintState {
  Active = 'ACTIVE',
  Completed = 'COMPLETED',
  Inactive = 'INACTIVE'
}

export type Status = {
  __typename?: 'Status';
  Column: Array<Column>;
  Task: Array<Task>;
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
};

export type Stream = {
  __typename?: 'Stream';
  Team: Team;
  description?: Maybe<Scalars['String']['output']>;
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
  projects: Array<Project>;
  streamMembers: Array<StreamMembers>;
  teamId: Scalars['String']['output'];
  updateAt?: Maybe<Scalars['DateTime']['output']>;
  workspace: Workspace;
  workspaceId: Scalars['String']['output'];
};

export type StreamMembers = {
  __typename?: 'StreamMembers';
  User: WorkspaceMember;
  id: Scalars['String']['output'];
  role: Scalars['String']['output'];
  stream: Stream;
  streamId: Scalars['String']['output'];
  userId: Scalars['String']['output'];
};

export type Summary = {
  __typename?: 'Summary';
  activities: Array<Activity>;
  statusOverview: Array<StatusOverview>;
  taskCountSummary: TaskCountSummary;
};

export type Task = {
  __typename?: 'Task';
  assignee?: Maybe<User>;
  checklistItems: Array<ChecklistItem>;
  createdAt: Scalars['DateTime']['output'];
  dependencies: Array<Dependency>;
  dependents: Array<Dependency>;
  description?: Maybe<Scalars['String']['output']>;
  dueDate?: Maybe<Scalars['DateTime']['output']>;
  id?: Maybe<Scalars['ID']['output']>;
  key: Scalars['String']['output'];
  parent?: Maybe<Task>;
  priority: Scalars['String']['output'];
  project?: Maybe<Project>;
  projectId: Scalars['String']['output'];
  reporter?: Maybe<User>;
  status?: Maybe<Status>;
  subtasks: Array<Task>;
  updatedAt: Scalars['DateTime']['output'];
};

export type Team = {
  __typename?: 'Team';
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
  stream: Stream;
  streamId: Scalars['String']['output'];
  streamMembers: Array<StreamMembers>;
};

export type User = {
  __typename?: 'User';
  activities?: Maybe<Array<Activity>>;
  assignedTasks?: Maybe<Array<Task>>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  defaultWorkspaceId?: Maybe<Scalars['String']['output']>;
  email: Scalars['String']['output'];
  enabledAI?: Maybe<Scalars['Boolean']['output']>;
  fullname: Scalars['String']['output'];
  id: Scalars['String']['output'];
  ownedWorkspaces?: Maybe<Array<Workspace>>;
  password?: Maybe<Scalars['String']['output']>;
  picture?: Maybe<Scalars['String']['output']>;
  preferredLanguage?: Maybe<Scalars['String']['output']>;
  twoFactorEnabled?: Maybe<Scalars['Boolean']['output']>;
  twoFactorSecret?: Maybe<Scalars['String']['output']>;
  twoFactorSecretAnswer?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  voice_id?: Maybe<Scalars['String']['output']>;
  workspaces?: Maybe<Array<WorkspaceMember>>;
};

export type Workspace = {
  __typename?: 'Workspace';
  aiEnabled: Scalars['Boolean']['output'];
  createdAt: Scalars['DateTime']['output'];
  defaultRoleId: Scalars['String']['output'];
  defaultStreamId?: Maybe<Scalars['Float']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  id: Scalars['String']['output'];
  inviteLink?: Maybe<Scalars['String']['output']>;
  inviteLinkActive: Scalars['Boolean']['output'];
  logo?: Maybe<Scalars['String']['output']>;
  members: Array<WorkspaceMember>;
  name: Scalars['String']['output'];
  owner: User;
  ownerId: Scalars['String']['output'];
  roles: Array<Role>;
  streams: Array<Stream>;
  stripeCustomerId?: Maybe<Scalars['String']['output']>;
  stripeSubscriptionId?: Maybe<Scalars['String']['output']>;
  subscriptionExpiryDate?: Maybe<Scalars['DateTime']['output']>;
  subscriptionPlan: Scalars['String']['output'];
  subscriptiontrialEnd?: Maybe<Scalars['DateTime']['output']>;
  teamSize?: Maybe<Scalars['Float']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};

export type WorkspaceMember = {
  __typename?: 'WorkspaceMember';
  id: Scalars['String']['output'];
  role: Role;
  roleId: Scalars['String']['output'];
  status: WorkspaceMemberStatus;
  user: User;
  userId: Scalars['String']['output'];
  workspace: Workspace;
  workspaceId: Scalars['String']['output'];
};

export enum WorkspaceMemberStatus {
  Active = 'ACTIVE',
  Inactive = 'INACTIVE',
  Pending = 'PENDING'
}

export type AddMemberDto = {
  WorkspaceMemberId: Scalars['String']['input'];
  workspaceId: Scalars['String']['input'];
};

export type CreateProjectDto = {
  description: Scalars['String']['input'];
  name: Scalars['String']['input'];
  streamName: Scalars['String']['input'];
  workspaceId: Scalars['String']['input'];
};

export type CreateRolesDto = {
  name: Scalars['String']['input'];
};

export type CreateStreamDto = {
  description?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  userId: Scalars['String']['input'];
  workspaceId: Scalars['String']['input'];
  workspaceMemberId: Scalars['String']['input'];
};

export type CreateTeamDto = {
  memberIds?: InputMaybe<Array<Scalars['String']['input']>>;
  name: Scalars['String']['input'];
  streamId: Scalars['String']['input'];
};

export type InviteMembersDto = {
  userEmails: Array<Scalars['String']['input']>;
  workspaceId: Scalars['String']['input'];
};

export type SendMessageDto = {
  channelId?: InputMaybe<Scalars['String']['input']>;
  isEdited: Scalars['Boolean']['input'];
  isPinned: Scalars['Boolean']['input'];
  text: Scalars['String']['input'];
};

export type StatusOverview = {
  __typename?: 'statusOverview';
  statusName: Scalars['String']['output'];
  taskCount: Scalars['Float']['output'];
};

export type TaskCountSummary = {
  __typename?: 'taskCountSummary';
  completedTasksCount: Scalars['Float']['output'];
  dueTasksCount: Scalars['Float']['output'];
  newTasksCount: Scalars['Float']['output'];
  overdueTasksCount: Scalars['Float']['output'];
  updatedTasksCount: Scalars['Float']['output'];
};

export type LoginUserMutationVariables = Exact<{
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
}>;


export type LoginUserMutation = { __typename?: 'Mutation', login: { __typename?: 'LoginResponse', user?: { __typename?: 'User', email: string, id: string, fullname: string, enabledAI?: boolean | null, defaultWorkspaceId?: string | null, preferredLanguage?: string | null, twoFactorEnabled?: boolean | null, voice_id?: string | null, picture?: string | null, twoFactorSecret?: string | null, twoFactorSecretAnswer?: string | null, workspaces?: Array<{ __typename?: 'WorkspaceMember', id: string, workspace: { __typename?: 'Workspace', id: string, name: string, logo?: string | null }, role: { __typename?: 'Role', id: string, name: string } }> | null } | null } };

export type RegisterUserMutationVariables = Exact<{
  fullname: Scalars['String']['input'];
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
  confirmPassword: Scalars['String']['input'];
}>;


export type RegisterUserMutation = { __typename?: 'Mutation', register: { __typename?: 'RegisterResponse', user?: { __typename?: 'User', email: string, id: string, fullname: string, enabledAI?: boolean | null, defaultWorkspaceId?: string | null, preferredLanguage?: string | null, twoFactorEnabled?: boolean | null, voice_id?: string | null, picture?: string | null, twoFactorSecret?: string | null, twoFactorSecretAnswer?: string | null, workspaces?: Array<{ __typename?: 'WorkspaceMember', id: string, workspace: { __typename?: 'Workspace', name: string, id: string, logo?: string | null }, role: { __typename?: 'Role', id: string, name: string } }> | null } | null } };


export const LoginUserDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"LoginUser"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"email"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"password"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"login"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"loginInput"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"email"},"value":{"kind":"Variable","name":{"kind":"Name","value":"email"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"password"},"value":{"kind":"Variable","name":{"kind":"Name","value":"password"}}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"user"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"fullname"}},{"kind":"Field","name":{"kind":"Name","value":"enabledAI"}},{"kind":"Field","name":{"kind":"Name","value":"defaultWorkspaceId"}},{"kind":"Field","name":{"kind":"Name","value":"preferredLanguage"}},{"kind":"Field","name":{"kind":"Name","value":"twoFactorEnabled"}},{"kind":"Field","name":{"kind":"Name","value":"voice_id"}},{"kind":"Field","name":{"kind":"Name","value":"picture"}},{"kind":"Field","name":{"kind":"Name","value":"twoFactorSecret"}},{"kind":"Field","name":{"kind":"Name","value":"twoFactorSecretAnswer"}},{"kind":"Field","name":{"kind":"Name","value":"workspaces"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"workspace"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"logo"}}]}},{"kind":"Field","name":{"kind":"Name","value":"role"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]}}]}}]}}]} as unknown as DocumentNode<LoginUserMutation, LoginUserMutationVariables>;
export const RegisterUserDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RegisterUser"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"fullname"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"email"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"password"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"confirmPassword"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"register"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"registerInput"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"fullname"},"value":{"kind":"Variable","name":{"kind":"Name","value":"fullname"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"email"},"value":{"kind":"Variable","name":{"kind":"Name","value":"email"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"password"},"value":{"kind":"Variable","name":{"kind":"Name","value":"password"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"confirmPassword"},"value":{"kind":"Variable","name":{"kind":"Name","value":"confirmPassword"}}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"user"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"fullname"}},{"kind":"Field","name":{"kind":"Name","value":"enabledAI"}},{"kind":"Field","name":{"kind":"Name","value":"defaultWorkspaceId"}},{"kind":"Field","name":{"kind":"Name","value":"preferredLanguage"}},{"kind":"Field","name":{"kind":"Name","value":"twoFactorEnabled"}},{"kind":"Field","name":{"kind":"Name","value":"voice_id"}},{"kind":"Field","name":{"kind":"Name","value":"picture"}},{"kind":"Field","name":{"kind":"Name","value":"twoFactorSecret"}},{"kind":"Field","name":{"kind":"Name","value":"twoFactorSecretAnswer"}},{"kind":"Field","name":{"kind":"Name","value":"workspaces"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"workspace"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"logo"}}]}},{"kind":"Field","name":{"kind":"Name","value":"role"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]}}]}}]}}]} as unknown as DocumentNode<RegisterUserMutation, RegisterUserMutationVariables>;