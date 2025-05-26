import { useContext } from "react";
import { AuthContext } from "../../provider/AuthContext";
import { ThemeContext } from "../../provider/ThemeContext";
import Swal from "sweetalert2";
import { TiPin } from "react-icons/ti";
import PageTitle from "../../utils/PageTitle.jsx";

const ShareGardenTips = () => {
  const { user } = useContext(AuthContext);
  const { theme } = useContext(ThemeContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    const tipData = Object.fromEntries(formData.entries());

    // console.log(tipData);
    fetch("https://gardening-community-server-side.vercel.app/api/v1/tip", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(tipData),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.acknowledged === true) {
          Swal.fire({
            title: "Good job!",
            text: "Tip successfully added",
            icon: "success",
          });
        } else {
          Swal.fire({
            text: "Something went wrong!",
            icon: "error",
          });
        }
      });
  };

  return (
    <div className="max-w-2xl mx-auto p-2 my-4 lg:my-12 min-h-[calc(100vh-200px)] md:bg-base-300">
      <PageTitle title="Share Tips" />
      <div className="mb-4 p-4">
        <h2 className="text-2xl md:text-3xl font-bold text-base-content flex items-center gap-2">
          <TiPin className="text-primary" />
          Share Your Gardening Tip
        </h2>
      </div>

      {/* form */}
      <form
        onSubmit={handleSubmit}
        id="gardenTipForm"
        className="max-w-2xl mx-auto p-2 lg:p-6 space-y-6"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* plant title */}
          <div>
            <label htmlFor="title" className={`block text-sm font-medium mb-1`}>
              Tip Title *
            </label>
            <input
              id="title"
              name="title"
              type="text"
              required
              className="w-full input"
              placeholder="e.g., How I Grow Tomatoes Indoors"
            />
            <p id="title-error" className="mt-1 text-sm text-red-600 hidden">
              Title is required
            </p>
          </div>
          {/* plant type */}
          <div>
            <label
              htmlFor="plantType"
              className={`block text-sm font-medium mb-1`}
            >
              Plant Type/Topic *
            </label>
            <input
              id="plantType"
              name="plantType"
              type="text"
              required
              className="w-full input"
              placeholder="e.g., Tomatoes, Roses, Composting"
            />
            <p
              id="plantType-error"
              className="mt-1 text-sm text-red-600 hidden"
            >
              Plant type is required
            </p>
          </div>
        </div>
        {/* difficulty level */}
        <div>
          <label
            htmlFor="difficulty"
            className={`block text-sm font-medium  mb-1`}
          >
            Difficulty Level *
          </label>
          <select
            id="difficulty"
            name="difficulty"
            required
            className="w-full select"
            defaultValue="medium"
          >
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>
        {/* description */}
        <div>
          <label
            htmlFor="description"
            className={`block text-sm font-medium mb-1`}
          >
            Detailed Description *
          </label>
          <textarea
            id="description"
            name="description"
            // rows="6"
            required
            minLength="50"
            className="w-full textarea "
            placeholder="Share your knowledge in detail..."
          ></textarea>
          <p
            id="description-error"
            className="mt-1 text-sm text-red-600 hidden"
          >
            Description must be at least 50 characters
          </p>
        </div>
        {/* image url */}
        <div>
          <label
            htmlFor="imageUrl"
            className={`block text-sm font-medium mb-1`}
          >
            Image URL (Optional)
          </label>
          <input
            id="imageUrl"
            name="imageUrl"
            type="url"
            className="w-full input"
            placeholder="https://example.com/your-image.jpg"
          />
          <p className="mt-1 text-xs text-gray-500">
            Please use a direct image link
          </p>
        </div>
        <div className="grid grid-cols-2 gap-6">
          {/* category */}
          <div>
            <label
              htmlFor="category"
              className={`block text-sm font-medium mb-1`}
            >
              Category *
            </label>
            <select
              id="category"
              name="category"
              required
              className="w-full select"
            >
              <option value="">Select a category</option>
              <option value="Composting">Composting</option>
              <option value="Plant Care">Plant Care</option>
              <option value="Vertical Gardening">Vertical Gardening</option>
              <option value="Container Gardening">Container Gardening</option>
              <option value="Organic Pest Control">Organic Pest Control</option>
              <option value="Soil Health">Soil Health</option>
            </select>
            <p id="category-error" className="mt-1 text-sm text-red-600 hidden">
              Please select a category
            </p>
          </div>
          {/* availablity */}
          <div>
            <label
              htmlFor="availability"
              className={`block text-sm font-medium mb-1`}
            >
              Visibility *
            </label>
            <select
              id="availability"
              name="availability"
              required
              className="w-full select"
              defaultValue="hidden"
            >
              <option value="public">Public (Share with community)</option>
              <option value="hidden">Hidden (Only visible to you)</option>
            </select>
          </div>
        </div>
        {/* user default */}
        <div
          className={`${
            theme === "light"
              ? "bg-gray-50 text-black"
              : "bg-base-300 text-white"
          } p-4 rounded-md`}
        >
          {/* name */}
          <div className="mb-3">
            <label className="block text-sm font-medium  mb-1">Your Name</label>
            <input
              id="userName"
              name="userName"
              type="text"
              className={`w-full input`}
              defaultValue={user?.displayName}
              readOnly
            />
          </div>
          {/* email */}
          <div>
            <label className="block text-sm font-medium  mb-1">
              Your Email
            </label>
            <input
              id="userEmail"
              name="userEmail"
              type="email"
              className="w-full input"
              defaultValue={user?.email}
              readOnly
            />
          </div>
        </div>

        <div>
          <button type="submit" className="btn btn-primary w-full btn-lg">
            Share Your Tip
          </button>
        </div>
      </form>
    </div>
  );
};

export default ShareGardenTips;
