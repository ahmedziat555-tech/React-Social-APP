import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function SkeletonPost() {
  return (
    <>
      {[0, 1, 2].map((_, index) => {
        return (
          <>
            <div key={index} className="p-4 border rounded-xl shadow-sm">
              {/* User Info */}
              <div className="flex items-center gap-3 mb-4">
                <Skeleton circle width={45} height={45} />

                <div className="flex-1">
                  <Skeleton width="40%" height={15} />
                  <Skeleton width="25%" height={12} />
                </div>
              </div>

              {/* Post Content */}
              <Skeleton count={2} height={15} />

              {/* Post Image */}
              <Skeleton height={250} width="100%" />

              {/* Actions */}
              <div className="flex gap-4 mt-3">
                <Skeleton width={60} height={20} />
                <Skeleton width={60} height={20} />
                <Skeleton width={60} height={20} />
              </div>
            </div>
          </>
        );
      })}
    </>
  );
}
