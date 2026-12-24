import client from "./client";

export const subscribeChannel = (username) =>
    client.post(`/subscriptions/${username}`).then(res => res.data)


export const unsubscribeChannel = (username) =>
    client.delete(`/subscriptions/${username}`).then(res => res.data)


export const getSubscribedChannels = () =>
    client.get('/subscriptions/profile/channels').then(res => res.data)


export const getSubscribedFeed = () =>
    client.get('/subscriptions/feed').then(res => res.data)

