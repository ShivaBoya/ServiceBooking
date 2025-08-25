// src/components/ErrorMessage.jsx
const ErrorMessage = ({ message }) => (
  <div className="text-center p-6">
    <p className="inline-block bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 px-4 py-3 rounded-xl text-sm">
      {message || "Something went wrong."}
    </p>
  </div>
);
export default ErrorMessage;
