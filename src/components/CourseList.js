import React, { Component } from "react";

class CourseList extends Component {
  state = {
    isEditing: false,
  };

  // render Course method
  renderCourse = () => {
    return (
      <li>
        <span>{this.props.details.name}</span>
        <button onClick={() => this.toggleState()}>Edit Course</button>
        <button onClick={() => this.props.removeCourse(this.props.index)}>
          Remove
        </button>
      </li>
    );
  };

  // Toggle State method
  toggleState = () => {
    let { isEditing } = this.state;
    this.setState({
      isEditing: !isEditing,
    });
  };

  // handle Update method
  handleUpdate = (e) => {
    e.preventDefault();
    this.props.editCourse(this.props.index, this.input.value);
    this.toggleState();
  };

  // render Update Form method
  renderUpdateForm = () => {
    return (
      <form onSubmit={this.handleUpdate}>
        <input type="text" ref={input => this.input = input} defaultValue={this.props.details.name} />
        <button>Update Course</button>
      </form>
    );
  };

  render() {
    let { isEditing } = this.state;
    return (
      <React.Fragment>
        {isEditing ? this.renderUpdateForm() : this.renderCourse()}
      </React.Fragment>
    );
  }
}

export default CourseList;
