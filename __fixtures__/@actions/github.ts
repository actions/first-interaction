import * as octokit from '../@octokit/rest.js'

export const getOctokit = () => octokit

export const context = {
  serverUrl: 'https://github.com',
  eventName: 'pull_request',
  issue: {
    number: 10
  },
  payload: {
    action: 'opened',
    number: 10,
    issue: {
      number: 10
    },
    pull_request: {
      number: 10
    },
    sender: {
      login: 'mona'
    }
  },
  repo: {
    owner: 'actions',
    repo: 'first-interaction'
  }
}
