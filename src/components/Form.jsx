import React, { useState } from "react";

export default function Form() {
  const [name, setName] = useState("");
  const [reg, setReg] = useState("");
  const [birthday, setBirthday] = useState("");
  const [selectedYes, setSelectedYes] = useState(false);

  // Optional: Auto-format DOB (DD/MM/YYYY)
  const handleDOBChange = (e) => {
    let input = e.target.value.replace(/\D/g, ""); // Remove non-numbers
    if (input.length > 2 && input.length <= 4)
      input = `${input.slice(0, 2)}/${input.slice(2)}`;
    else if (input.length > 4)
      input = `${input.slice(0, 2)}/${input.slice(2, 4)}/${input.slice(4, 8)}`;
    setBirthday(input);
  };

  return (
    <div className="flex gap-6 bg-black p-6 rounded-lg shadow-lg w-[800px] justify-between">
      {/* LEFT SECTION */}
      <div className="flex flex-col gap-4 w-1/2">
        {/* Name Input */}
        <div>
          <label className="block mb-1 text-gray-300">
            Enter Name <span className="text-sm">(Should be letters only)</span>
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => {
              if (/^[a-zA-Z\s]*$/.test(e.target.value)) setName(e.target.value);
            }}
            className="w-full bg-gray-600 text-white p-2 rounded outline-none"
          />
        </div>

        {/* Registration Number */}
        <div>
          <label className="block mb-1 text-gray-300">
            Enter Reg Number{" "}
            <span className="text-sm">(Should be 9 numbers only)</span>
          </label>
          <input
            type="text"
            value={reg}
            onChange={(e) => {
              if (/^\d{0,9}$/.test(e.target.value)) setReg(e.target.value);
            }}
            className="w-full bg-gray-600 text-white p-2 rounded outline-none"
          />
        </div>

        {/* Birthday Manual Input */}
        <div>
          <label className="block mb-1 text-gray-300">
            Enter birthday <span className="text-sm">(DD/MM/YYYY)</span>
          </label>
          <input
            type="text"
            value={birthday}
            onChange={handleDOBChange}
            placeholder="DD/MM/YYYY"
            maxLength={10}
            className="w-full bg-gray-600 text-white p-2 rounded outline-none"
          />
        </div>

        {/* Webdev Question */}
        <div>
          <label className="block mb-2 text-gray-300">
            Is webdev the best domain? :)
            <span className="block text-xs text-gray-400">
              (On clicking green here, the red disappears and only green is
              visible)
            </span>
          </label>
          <div className="flex gap-4">
            <button
              onClick={() => setSelectedYes(true)}
              className={`px-6 py-2 rounded ${
                selectedYes ? "bg-green-500" : "bg-green-600 hover:bg-green-500"
              }`}
            >
              YES
            </button>
            {!selectedYes && (
              <button className="px-6 py-2 bg-red-600 hover:bg-red-500 rounded">
                NO
              </button>
            )}
          </div>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="w-1/2 bg-gray-900 p-6 rounded">
        <h2 className="text-center font-semibold mb-4">
          MIST Mancomm Member 69
        </h2>
        <p className="mb-2">
          My name is <span className="font-bold">{name || "..."}</span>
        </p>
        <p className="mb-2">
          My registration number is{" "}
          <span className="font-bold">{reg || "..."}</span>
        </p>
        <p className="mb-2">
          My birthday is on{" "}
          <span className="font-bold">{birthday || "DD/MM/YYYY"}</span>
        </p>
        <p className="mb-4">Is webdev the best domain? :)</p>

        {selectedYes ? (
          <button className="w-full bg-green-500 text-black font-bold py-2 rounded">
            YES
          </button>
        ) : (
          <div className="flex flex-col gap-3">
            <button className="w-full bg-green-500 text-black font-bold py-2 rounded">
              YES
            </button>
            <button className="w-full bg-red-500 text-white font-bold py-2 rounded">
              NO
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
