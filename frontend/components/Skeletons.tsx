"use client";

// Message Skeleton
export function MessageSkeleton() {
  return (
    <div className="flex gap-4 p-3 animate-pulse">
      <div className="w-10 h-10 bg-gray-700 rounded-full flex-shrink-0"></div>
      <div className="flex-1">
        <div className="flex gap-2 mb-2">
          <div className="h-4 w-24 bg-gray-700 rounded"></div>
          <div className="h-4 w-20 bg-gray-700 rounded"></div>
        </div>
        <div className="space-y-2">
          <div className="h-4 w-full bg-gray-700 rounded"></div>
          <div className="h-4 w-3/4 bg-gray-700 rounded"></div>
        </div>
      </div>
    </div>
  );
}

// Channel List Skeleton
export function ChannelListSkeleton() {
  return (
    <div className="space-y-2 p-4">
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="flex items-center gap-2 p-2 animate-pulse">
          <div className="w-4 h-4 bg-gray-700 rounded"></div>
          <div className="h-4 w-32 bg-gray-700 rounded"></div>
        </div>
      ))}
    </div>
  );
}

// Member List Skeleton
export function MemberListSkeleton() {
  return (
    <div className="space-y-3 p-4">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="flex items-center gap-3 animate-pulse">
          <div className="w-8 h-8 bg-gray-700 rounded-full flex-shrink-0"></div>
          <div className="h-4 w-24 bg-gray-700 rounded"></div>
        </div>
      ))}
    </div>
  );
}

// Chat Area Skeleton
export function ChatAreaSkeleton() {
  return (
    <div className="flex flex-col h-full">
      <div className="h-14 border-b border-gray-700 flex items-center px-6 animate-pulse">
        <div className="h-6 w-40 bg-gray-700 rounded"></div>
      </div>
      <div className="flex-1 space-y-4 overflow-y-auto p-6">
        {[1, 2, 3].map((i) => (
          <MessageSkeleton key={i} />
        ))}
      </div>
      <div className="border-t border-gray-700 p-6 animate-pulse">
        <div className="h-10 bg-gray-700 rounded-lg"></div>
      </div>
    </div>
  );
}
