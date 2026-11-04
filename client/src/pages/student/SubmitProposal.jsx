// import { useState } from "react";
// import { useDispatch } from "react-redux";
// import { submitProjectProposal } from "../../store/slices/studentSlice";

// const SubmitProposal = () => {
//   const [proposalData, setProposalData] = useState({
//     title: "",
//     description: "",
//     supervisorId: "",
//   });
//   const [isLoading, setIsLoading] = useState(false);
//   const dispatch = useDispatch();

//   const handleChange = (e) => {
//     setProposalData({
//       ...proposalData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);

//     //   try {
//     //     await dispatch(submitProjectProposal(proposalData));
//     //     setIsLoading(false);
//     //   } catch (error) {
//     //     console.error("Error submitting project proposal:", error);
//     //   } finally {
//     //     setIsLoading(false);
//     //   }
//     // };

//     try {
//       await dispatch(submitProjectProposal(proposalData)).unwrap();

//       setProposalData({
//         title: "",
//         description: "",
//         supervisorId: "",
//       });
//     } catch (error) {
//       console.error("Error submitting project proposal:", error);
//     } finally {
//       setIsLoading(false);
//     }

//     return (
//       <>
//         <div className="space-y-6">
//           <div className="card">
//             <div className="card-header">
//               <h1 className="card-title">Submit Project Proposal</h1>
//               <p className="card-subtitle">
//                 Please fill out all sections of your project proposal. Make sure
//                 to be detailed and clear about your project goals.
//               </p>
//             </div>

//             <form onSubmit={handleSubmit} className="space-y-6">
//               <div>
//                 <label className="label">Project Title</label>
//                 <input
//                   type="text"
//                   name="title"
//                   value={proposalData.title}
//                   onChange={handleChange}
//                   className="input"
//                   placeholder="Enter project title"
//                   required
//                 />
//               </div>
//               <div>
//                 <label className="label">Project Description</label>
//                 <textarea
//                   name="description"
//                   value={proposalData.description}
//                   onChange={handleChange}
//                   className="input min-h-30"
//                   placeholder="Enter project description"
//                   required
//                 />
//               </div>

//               <div className="flex justify-end space-x-4 pt-4 border-t border-slate-200">
//                 <button
//                   className="btn-primary disabled:opacity-50"
//                   type="submit"
//                   disabled={isLoading}
//                 >
//                   {isLoading ? "Submitting..." : "Submit Proposal"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       </>
//     );
//   };
// };
// export default SubmitProposal;

import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {
  submitProjectProposal,
  getStudentProject,
} from "../../store/slices/studentSlice";

const SubmitProposal = () => {
  const dispatch = useDispatch();

  useEffect(() => {
  dispatch(getStudentProject());
}, [dispatch]);

  const [proposalData, setProposalData] = useState({
    title: "",
    description: "",
    supervisorId: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProposalData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!proposalData.title.trim()) {
      alert("Please enter project title");
      return;
    }

    if (!proposalData.description.trim()) {
      alert("Please enter project description");
      return;
    }

    try {
      setIsLoading(true);

      await dispatch(
        submitProjectProposal(proposalData)
      ).unwrap();

      setProposalData({
        title: "",
        description: "",
        supervisorId: "",
      });
    } catch (error) {

      const status = error?.response?.status;

const message =
  error?.response?.data?.message ||
  error?.message ||
  "Something went wrong while submitting the proposal.";

console.error("Error submitting project proposal:", {
  status,
  message,
});

toast.error(message);
      // console.error(
      //   // "Error submitting project proposal:",
      //   // error
      // );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-4xl">
        <div className="rounded-xl bg-white p-6 shadow">
          <h1 className="text-2xl font-bold text-gray-900">
            Submit Project Proposal
          </h1>

          <p className="mt-2 text-gray-600">
            Please fill out all sections of your project proposal.
            Make sure to be detailed and clear about your project
            goals.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-6 space-y-6"
          >
            {/* Project Title */}
            <div>
              <label
                htmlFor="title"
                className="mb-2 block font-medium text-gray-700"
              >
                Project Title
              </label>

              <input
                id="title"
                name="title"
                type="text"
                value={proposalData.title}
                onChange={handleChange}
                placeholder="Enter your project title"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            {/* Project Description */}
            <div>
              <label
                htmlFor="description"
                className="mb-2 block font-medium text-gray-700"
              >
                Project Description
              </label>

              <textarea
                id="description"
                name="description"
                rows={6}
                value={proposalData.description}
                onChange={handleChange}
                placeholder="Describe your project..."
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            {/* Submit */}
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={isLoading}
                className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isLoading
                  ? "Submitting..."
                  : "Submit Proposal"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SubmitProposal;