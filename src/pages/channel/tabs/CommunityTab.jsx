import React, { useEffect, useState, useCallback } from "react";
import { Navigate, useOutletContext, useParams } from "react-router-dom";
import { channelPosts } from "../../../api/post.api";
import PostForm from "../../../components/community/PostForm";
import PostCard from "../../../components/community/PostCard";

export default function CommunityTab() {

    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null)

    const { username: routeUsername } = useParams() 
    const isValidRoute = routeUsername?.startsWith("@") && routeUsername.length > 1;
    const username = isValidRoute ? routeUsername.slice(1) : null;

    const { isOwner } = useOutletContext();

    const fetchPosts = useCallback(async () => {
        setLoading(true);
        try {
            const response = await channelPosts(username);
            setPosts(response?.data || []);
        } catch (error) {
            setError("Fetch posts error:", error);
            setPosts([]);
        } finally {
            setLoading(false);
        }
    }, [username]);

    useEffect(() => {
        if (username) {
            fetchPosts();
        }
    }, [username, fetchPosts]);

    if (error) {
        return <p role="alert">{error.message}</p>;
    }

    if (loading) {
        return (
            <div className="flex justify-center items-center h-60">
                <p className="text-gray-500">Loading posts...</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {isOwner && <PostForm setPosts={setPosts} />}

            {posts.length === 0 ? (
                <div className="flex justify-center items-center h-40">
                    <p className="text-gray-500">No posts yet</p>
                </div>
            ) : (
                <div className="flex flex-col items-center gap-6">
                    {posts.map((post) => (
                        <PostCard key={post._id} post={post} setPosts={setPosts} />
                    ))}
                </div>
            )}
        </div>
    );
}