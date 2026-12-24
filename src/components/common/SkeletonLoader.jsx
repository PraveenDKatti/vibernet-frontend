import React from 'react'

function SkeletonLoader({ direct = "column" }) {
    return (
        <div className={`p-4 bg-gray-50 h-full w-full rounded-xl shadow-md flex ${direct === 'column' ? 'flex-col' : 'flex-row'} gap-3 animate-pulse`} >
            <div className="flex-1 md:min-h-50 bg-gray-200 rounded-md" />
            <div className="flex gap-3 items-center">
                <div className="w-6 h-6 bg-gray-200 rounded-full shrink-0" />
                <div className="space-y-3 flex-1">
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                    <div className="h-4 bg-gray-200 rounded w-1/2" />
                </div>
            </div>
        </div>
    )
}

export default SkeletonLoader