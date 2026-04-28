export default function CourseCard({ course, onLearn, onDelete }) {
  return (
    <div className="card">
      <h3>{course.name}</h3>
      <p>{course.desc}</p>
      <div className="buttons">
        <button onClick={() => onLearn(course.name)}>学习</button>
        <button onClick={() => onDelete(course.id)}>删除</button>
      </div>
    </div>
  );
}