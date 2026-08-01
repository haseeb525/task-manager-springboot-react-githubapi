import axios from 'axios';

export const getGitHubUserProfile = async (username = 'haseeb525') => {
  const response = await axios.get(`https://api.github.com/users/${username}`);
  return response.data;
};