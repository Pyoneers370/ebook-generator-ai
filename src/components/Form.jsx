import React from "react";

export default function Form() {
  return (
    <form>
      <label htmlFor="email">Email</label>
      <input
        id="email"
        name="email"
        type="email"
        aria-required="true"
        required
        className="focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        type="submit"
        className="focus:outline-none focus:ring-2 focus:ring-blue-500"
        aria-label="Submit form"
      >
        Submit
      </button>
    </form>
  );
}

"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview"
},