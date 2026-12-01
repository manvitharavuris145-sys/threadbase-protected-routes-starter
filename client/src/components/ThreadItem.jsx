
// Import useAuth to access the logged-in user's details
import { useAuth } from "../auth/AuthContext.jsx";

export default function ThreadItem({ thread }) {

  // Get the currently logged-in user
  const { user } = useAuth();

  // Check whether the logged-in user is the author of this thread
  const isAuthor = user?.userId === thread.authorId;

  // Check whether the logged-in user has the admin role
  const isAdmin = user?.role === "admin";

  // Allow editing and deleting if the user is the author or an admin
  const canEdit = isAuthor || isAdmin;

  return (
    <article className="thread">

      {/* Display the thread title */}
      <h3>{thread.title}</h3>

      {/* Display the thread body */}
      <p>{thread.body}</p>

      {/* Display the author's name */}
      <p className="byline">by {thread.authorName}</p>

      {/* Show Edit and Delete buttons only if the user is the author or admin */}
      {canEdit && (
        <div className="controls">

          {/* Edit button */}
          <button>Edit</button>

          {/* Delete button */}
          <button className="danger">Delete</button>

        </div>
      )}

    </article>
  );
}
