import React, { useRef, useState } from "react";

const HOBBIES = ["music", "movies", "plastic models"];

export default function SubmitData() {
  const [username, setUsername] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");

  const [gender, setGender] = useState("male");
  const [role, setRole] = useState("general staff");

  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);

  // ✅ useRef in map with index (as hint)
  const hobbyRef = useRef([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const selectedHobbies = hobbyRef.current
      .filter((el) => el && el.checked)
      .map((el) => el.value);

    setResult({
      username,
      firstname,
      lastname,
      gender,
      hobbies: selectedHobbies,
      role,
    });

    setSubmitted(true);
  };

  const backToForm = () => setSubmitted(false);

  // style close to expected output
  const container = {
    width: 520,
    margin: "60px auto",
    fontFamily: "Times New Roman, serif",
  };
  const row = { marginBottom: 10 };
  const label = { display: "inline-block", width: 110 };
  const red = { color: "#a33", fontWeight: "bold" };
  const title = { fontSize: 22, fontWeight: "bold", marginBottom: 18 };

  return (
    <div style={container}>
      {submitted ? (
        <>
          <div style={title}>Submit Data</div>

          <div style={row}>
            <span style={label}>Username:</span>{" "}
            <span style={red}>{result.username || "-"}</span>
          </div>

          <div style={row}>
            <span style={label}>Firstname:</span>{" "}
            <span style={red}>{result.firstname || "-"}</span>
          </div>

          <div style={row}>
            <span style={label}>Lastname:</span>{" "}
            <span style={red}>{result.lastname || "-"}</span>
          </div>

          <div style={row}>
            <span style={label}>Gender:</span>{" "}
            <span style={red}>{result.gender || "-"}</span>
          </div>

          <div style={row}>
            <span style={label}>Hoobies:</span>{" "}
            <span style={red}>
              {result.hobbies.length ? result.hobbies.join(", ") : "-"}
            </span>
          </div>

          <div style={row}>
            <span style={label}>Role:</span>{" "}
            <span style={red}>{result.role || "-"}</span>
          </div>

          <button onClick={backToForm} style={{ marginTop: 12 }}>
            Back to form
          </button>
        </>
      ) : (
        <form onSubmit={handleSubmit}>
          <div style={row}>
            <div style={{ marginBottom: 4, fontWeight: "bold" }}>Username</div>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={{ width: 180 }}
            />
          </div>

          <div style={row}>
            <div style={{ marginBottom: 4, fontWeight: "bold" }}>Firstname</div>
            <input
              value={firstname}
              onChange={(e) => setFirstname(e.target.value)}
              style={{ width: 180 }}
            />
          </div>

          <div style={row}>
            <div style={{ marginBottom: 4, fontWeight: "bold" }}>Lastname</div>
            <input
              value={lastname}
              onChange={(e) => setLastname(e.target.value)}
              style={{ width: 180 }}
            />
          </div>

          <div style={row}>
            <div style={{ marginBottom: 4, fontWeight: "bold" }}>Gender</div>

            <label style={{ marginRight: 10 }}>
              <input
                type="radio"
                name="gender"
                checked={gender === "male"}
                onChange={() => setGender("male")}
              />{" "}
              Male
            </label>

            <label style={{ marginRight: 10 }}>
              <input
                type="radio"
                name="gender"
                checked={gender === "female"}
                onChange={() => setGender("female")}
              />{" "}
              Female
            </label>

            <label>
              <input
                type="radio"
                name="gender"
                checked={gender === "others"}
                onChange={() => setGender("others")}
              />{" "}
              Others
            </label>
          </div>

          <div style={row}>
            <div style={{ marginBottom: 4, fontWeight: "bold" }}>Hobbies</div>

            {HOBBIES.map((h, index) => (
              <label key={h} style={{ display: "block" }}>
                <input
                  type="checkbox"
                  value={h}
                  ref={(el) => (hobbyRef.current[index] = el)}
                />{" "}
                {h.charAt(0).toUpperCase() + h.slice(1)}
              </label>
            ))}
          </div>

          <div style={row}>
            <div style={{ marginBottom: 4, fontWeight: "bold" }}>Role</div>
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="general staff">General Staff</option>
              <option value="developer">Developer</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <button type="submit">Submit</button>
        </form>
      )}
    </div>
  );
}

