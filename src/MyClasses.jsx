
import { useState } from "react";
import "./MyClasses.css";

const subjects = {
  9: ["Hindi", "English", "Mathematics", "Science", "Social Science", "Sanskrit"],
  10: ["Hindi", "English", "Mathematics", "Science", "Social Science", "Sanskrit"],
  11: {
    Science: ["Physics", "Chemistry", "Mathematics", "Biology", "English", "Hindi"],
    Commerce: ["Accountancy", "Business Studies", "Economics", "English", "Hindi"],
    Arts: ["History", "Geography", "Political Science", "Economics", "English", "Hindi"]
  },
  12: {
    Science: ["Physics", "Chemistry", "Mathematics", "Biology", "English", "Hindi"],
    Commerce: ["Accountancy", "Business Studies", "Economics", "English", "Hindi"],
    Arts: ["History", "Geography", "Political Science", "Economics", "English", "Hindi"]
  }
};

const learningOptions = [
  {
    title: "Video Lectures",
    description: "Watch recorded lessons and understand concepts."
  },
  {
    title: "Chapter-wise Notes",
    description: "Read notes and revise important topics."
  },
  {
    title: "Important Questions",
    description: "Prepare with important board examination questions."
  },
  {
    title: "MCQ Practice Tests",
    description: "Practice objective questions and test your knowledge."
  }
];

const streams = ["Science", "Commerce", "Arts"];

function MyClasses({ onBack }) {
  const [selectedClass, setSelectedClass] = useState(null);
  const [selectedStream, setSelectedStream] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [selectedChapter, setSelectedChapter] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null);

  const resetSelection = () => {
    setSelectedClass(null);
    setSelectedStream(null);
    setSelectedSubject(null);
    setSelectedChapter(null);
    setSelectedOption(null);
  };

  const goBack = () => {
    if (selectedOption) setSelectedOption(null);
    else if (selectedChapter) setSelectedChapter(null);
    else if (selectedSubject) setSelectedSubject(null);
    else if (selectedStream) setSelectedStream(null);
    else if (selectedClass) setSelectedClass(null);
    else if (onBack) onBack();
  };

  let currentSubjects = [];

  if (selectedClass === 9 || selectedClass === 10) {
    currentSubjects = subjects[selectedClass];
  } else if (selectedClass === 11 || selectedClass === 12) {
    currentSubjects = selectedStream
      ? subjects[selectedClass][selectedStream]
      : [];
  }

  const chapters = Array.from(
    { length: 5 },
    (_, index) => `Chapter ${index + 1}`
  );

  const pageTitle = selectedOption
    ? selectedOption
    : selectedChapter
    ? selectedChapter
    : selectedSubject
    ? `${selectedSubject} Chapters`
    : selectedStream
    ? `${selectedStream} Subjects`
    : selectedClass
    ? `Class ${selectedClass}`
    : "My Classes";

  const pageDescription = selectedOption
    ? "Your learning material"
    : selectedChapter
    ? `${selectedSubject} • Class ${selectedClass}`
    : selectedSubject
    ? "Choose a chapter and start learning."
    : selectedStream
    ? `Class ${selectedClass} • Select your subject`
    : selectedClass
    ? "Choose your learning stream or subject."
    : "Choose your class and continue your learning journey.";

  return (
    <div className="my-classes">
      <div className="classes-topbar">
        <div className="classes-brand">
          <div className="brand-mark">N</div>
          <div>
            <h2>NAYAN CLASSES</h2>
            <span>YOUR LEARNING SPACE</span>
          </div>
        </div>

        <div className="classes-board-label">
          BIHAR BOARD
        </div>
      </div>

      <div className="classes-content">
        <div className="classes-navigation">
          <button className="class-back-btn" onClick={goBack}>
            ← Back
          </button>

          <span className="classes-breadcrumb">
            Home / My Classes
            {selectedClass && ` / Class ${selectedClass}`}
            {selectedStream && ` / ${selectedStream}`}
            {selectedSubject && ` / ${selectedSubject}`}
            {selectedChapter && ` / ${selectedChapter}`}
          </span>
        </div>

        <div className="classes-heading">
          <div>
            <span className="classes-eyebrow">LEARN • PRACTICE • SUCCEED</span>
            <h1>{pageTitle}</h1>
            <p>{pageDescription}</p>
          </div>
          {selectedClass && (
            <div className="class-number">
              <span>CLASS</span>
              <strong>{selectedClass}</strong>
            </div>
          )}
        </div>

        {!selectedClass && (
          <>
            <div className="classes-banner">
              <div>
                <span>WELCOME TO YOUR CLASSROOM</span>
                <h2>Learn at your own pace.</h2>
                <p>
                  Access lessons, notes, questions and practice tests
                  in one place.
                </p>
              </div>
              <div className="banner-decoration">NC</div>
            </div>

            <div className="section-heading">
              <div>
                <h2>Choose Your Class</h2>
                <p>Select your current academic class.</p>
              </div>
              <span>CLASS 09 — 12</span>
            </div>

            <div className="my-class-grid">
              {[9, 10, 11, 12].map((classNum) => (
                <button
                  className={`my-class-card class-card-${classNum}`}
                  key={classNum}
                  onClick={() => {
                    resetSelection();
                    setSelectedClass(classNum);
                  }}
                >
                  <span className="class-card-label">BIHAR BOARD</span>
                  <span className="class-card-number">
                    {String(classNum).padStart(2, "0")}
                  </span>
                  <h2>Class {classNum}</h2>
                  <p>
                    {classNum <= 10
                      ? "Secondary Education"
                      : "Senior Secondary Education"}
                  </p>
                  <span className="card-action">Explore Class →</span>
                </button>
              ))}
            </div>
          </>
        )}

        {(selectedClass === 11 || selectedClass === 12) &&
          !selectedStream && (
            <>
              <div className="section-heading">
                <div>
                  <h2>Select Your Stream</h2>
                  <p>Choose your academic stream.</p>
                </div>
              </div>

              <div className="my-class-grid">
                {streams.map((stream) => (
                  <button
                    className="my-class-card"
                    key={stream}
                    onClick={() => setSelectedStream(stream)}
                  >
                    <span className="subject-card-label">STREAM</span>
                    <h2>{stream}</h2>
                    <p>Explore {stream} subjects</p>
                    <span className="card-action">View Subjects →</span>
                  </button>
                ))}
              </div>
            </>
          )}

        {selectedClass &&
          (selectedClass === 9 || selectedClass === 10) &&
          !selectedSubject && (
            <>
              <div className="section-heading">
                <div>
                  <h2>Explore Subjects</h2>
                  <p>Choose a subject to view its chapters.</p>
                </div>
              </div>

              <div className="my-class-grid">
                {currentSubjects.map((subject) => (
                  <button
                    className="my-class-card"
                    key={subject}
                    onClick={() => setSelectedSubject(subject)}
                  >
                    <span className="subject-card-label">SUBJECT</span>
                    <h2>{subject}</h2>
                    <p>Chapter-wise learning materials</p>
                    <span className="card-action">View Chapters →</span>
                  </button>
                ))}
              </div>
            </>
          )}

        {selectedStream && !selectedSubject && (
          <>
            <div className="section-heading">
              <div>
                <h2>Explore Subjects</h2>
                <p>Choose your preferred subject.</p>
              </div>
            </div>

            <div className="my-class-grid">
              {currentSubjects.map((subject) => (
                <button
                  className="my-class-card"
                  key={subject}
                  onClick={() => setSelectedSubject(subject)}
                >
                  <span className="subject-card-label">SUBJECT</span>
                  <h2>{subject}</h2>
                  <p>Chapter-wise learning materials</p>
                  <span className="card-action">View Chapters →</span>
                </button>
              ))}
            </div>
          </>
        )}

        {selectedSubject && !selectedChapter && (
          <>
            <div className="section-heading">
              <div>
                <h2>Chapter List</h2>
                <p>Select a chapter to start learning.</p>
              </div>
              <span>5 DEMO CHAPTERS</span>
            </div>

            <div className="my-class-grid">
              {chapters.map((chapter, index) => (
                <button
                  className="my-class-card chapter-card"
                  key={chapter}
                  onClick={() => setSelectedChapter(chapter)}
                >
                  <span className="chapter-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2>{chapter}</h2>
                  <p>{selectedSubject} learning materials</p>
                  <span className="card-action">Open Chapter →</span>
                </button>
              ))}
            </div>
          </>
        )}

        {selectedChapter && !selectedOption && (
          <>
            <div className="section-heading">
              <div>
                <h2>Learning Resources</h2>
                <p>Choose how you want to study this chapter.</p>
              </div>
            </div>

            <div className="my-class-grid">
              {learningOptions.map((option, index) => (
                <button
                  className="my-class-card learning-card"
                  key={option.title}
                  onClick={() => setSelectedOption(option.title)}
                >
                  <span className="resource-number">
                    RESOURCE 0{index + 1}
                  </span>
                  <h2>{option.title}</h2>
                  <p>{option.description}</p>
                  <span className="card-action">Open Resource →</span>
                </button>
              ))}
            </div>
          </>
        )}

        {selectedOption && (
          <div className="selected-class">
            <span className="classes-eyebrow">YOUR LEARNING MATERIAL</span>
            <h2>{selectedOption}</h2>
            <h3>{selectedChapter}</h3>

            <p>
              {selectedSubject} • Class {selectedClass}
              {selectedStream && ` • ${selectedStream}`}
            </p>

            <div className="content-placeholder">
              <h3>Learning content coming soon</h3>
              <p>
                This section is ready for adding actual Bihar Board
                learning content, videos, PDFs and practice materials.
              </p>
            </div>

            <button
              className="class-back-btn"
              onClick={() => setSelectedOption(null)}
            >
              ← Back to Resources
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default MyClasses;
