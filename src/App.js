import React, { Component } from "react";
import "./App.css";
import CourseForm from "./components/CourseForm";
import CourseList from "./components/CourseList";

class App extends Component {
  state = {
    courses: [{ name: "HTML" }, { name: "CSS" }, { name: "JavaScript" }],
    current: "",
  };

  // updateCourse
  updateCourse = (e) => {
    this.setState({
      current: e.target.value,
    });
  };

  // addCourse
  addCourse = (e) => {
    e.preventDefault();
    let current = this.state.current;
    let courses = this.state.courses;
    courses.push({ name: current });
    this.setState({
      courses: courses,
      current: "",
    });
  };

  // removeCourse
  removeCourse = (index) => {
    let courses = this.state.courses;
    courses.splice(index, 1);
    this.setState({
      courses: courses,
    });
  };

  // editCourse
  editCourse = (index, value) => {
    let courses = this.state.courses;
    courses[index].name = value;
    this.setState({
      courses: courses,
    });
  };

  render() {
    const { courses } = this.state;
    const courseList = courses.map((course, index) => {
      return (
        <CourseList
          details={course}
          key={index}
          index={index}
          removeCourse={this.removeCourse}
          editCourse={this.editCourse}
        />
      );
    });
    return (
      <section className="App">
        <h2>Add Courses</h2>
        <CourseForm
          current={this.state.current}
          updateCourse={this.updateCourse}
          addCourse={this.addCourse}
        />
        <ul>{courseList}</ul>
      </section>
    );
  }
}

export default App;
