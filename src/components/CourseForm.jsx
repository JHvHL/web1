export default function CourseForm({
  courseName,
  setCourseName,
  onAdd,
  searchKey,
  setSearchKey,
  inputRef
}) {
  return (
    <div className="form-box">
      <div className="input-line">
        <input
          ref={inputRef}
          value={courseName}
          onChange={(e) => setCourseName(e.target.value)}
          placeholder="输入课程名称"
        />
        <button onClick={onAdd}>添加课程</button>
      </div>

      <div className="search-line">
        <input
          value={searchKey}
          onChange={(e) => setSearchKey(e.target.value)}
          placeholder="搜索课程"
        />
      </div>
    </div>
  );
}