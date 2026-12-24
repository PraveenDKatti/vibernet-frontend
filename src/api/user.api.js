import client from "./client";

export const currentUser = () =>
    client.get("/users/current-user").then(res => res.data)


export const updateAccount = (data) =>
    client.patch("/users/update-account", data).then(res => res.data)


export const avatar = (data) =>
    client.patch("/users/avatar", data).then(res => res.data)


export const cover = (data) =>
    client.patch("/users/cover", data).then(res => res.data)


export const channelProfile = (username) =>
    client.get(`/users/${username}`).then(res => res.data)


export const watchHistory = () =>
    client.get("/users/history").then(res => res.data)

