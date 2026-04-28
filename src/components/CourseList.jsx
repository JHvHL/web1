import CourseCard from "./CourseCard.jsx";

export default function CourseList({ courses, onLearn, onDelete }) {
  if (courses.length === 0) {
    return <div>暂无课程</div>;
  }

  return (
    <div className="list">
      {courses.map((item) => (
        <CourseCard
          key={item.id}
          course={item}
          onLearn={onLearn}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}