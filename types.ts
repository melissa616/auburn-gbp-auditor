export interface BusinessQuery {
  name: string;
  address: string;
}

export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
  maps?: {
    uri: string;
    title: string;
    placeAnswerSources?: {
      reviewSnippets?: {
        content: string;
      }[]
    }[]
  };
}

export interface AuditResult {
  rawMarkdown: string;
  sources: GroundingChunk[];
}

export enum AppState {
  IDLE,
  ANALYZING,
  RESULTS,
  ERROR
}
