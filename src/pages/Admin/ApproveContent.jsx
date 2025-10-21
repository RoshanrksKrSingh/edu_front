import { getPendingContent } from "../../services/contentService";

const ApproveContent = () => {
  const pending = getPendingContent();

  return (
    <div>
      <h2>Pending Content</h2>
      {pending.map((item) => (
        <div key={item.id}>
          <p>{item.title}</p>
          <button>Approve</button>
          <button>Reject</button>
        </div>
      ))}
    </div>
  );
};
export default ApproveContent;