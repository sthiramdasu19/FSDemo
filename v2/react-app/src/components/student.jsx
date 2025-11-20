import React, { useState } from 'react';

function Student(){

  const [studentId,setStudentId] = useState(0);
  const [firstName,setFirstName] = useState('');
  const [lastName,setLastName] = useState('');
  const [standard,setStandard] = useState('');  
  const [phoneNumber,setPhoneNumber] = useState('');
  const [address,setAddress] = useState('');
  
  
      const handleChangeStudentId = (event) => {
        setStudentId(event.target.value);
      };
      const handleChangeFirstName = (event) => {
        setFirstName(event.target.value);
      };
      const handleChangeLastName = (event) => {
        setLastName(event.target.value);
      };
      const handleChangeStandard = (event) => {
        setStandard(event.target.value);
      };
      const handleChangePhoneNumber = (event) => {
        setPhoneNumber(event.target.value);
      };
      const handleChangeAddress = (event) => {
        setAddress(event.target.value);
      };

      const handleSubmit = async (e) => {
        
        e.preventDefault();

         const student = {
          firstName: firstName,
          lastName: lastName,
          standard: standard,
          phoneNumber: phoneNumber,
          address: address,
        };

        const res = await fetch(studentUrl, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(student),
        });
        alert(res.ok ? "Student saved successfully!" : "Error saving student");

      };
      const handleUpdate = async () => {
    if (!studentId) {
      alert("Please enter Student ID for update");
      return;
    }

    const student = {
      studentId,
      firstName,
      lastName,
      standard,
      phoneNumber,
      address,
    };

    const res = await fetch(`${studentUrl}/${studentId}`, {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(student),
    });

    alert(res.ok ? "Student updated successfully!" : "Error updating student");
    clearForm();
  };
const handleDelete = async () => {
    if (!studentId) {
      alert("Please enter Student ID to delete");
      return;
    }

    const res = await fetch(`${studentUrl}/${studentId}`, {
      method: "DELETE",
    });

    alert(res.ok ? "Student deleted successfully!" : "Error deleting student");
    clearForm();
  };

  //js code
return (<>
student registration form

    <h1>School Management System</h1>

    
    <form  id="formStudentRegistration">
      <label>Student ID (for Update/Delete):</label><br />
      <input type="text" id="StudentId" value={studentId} onChange={handleChangeStudentId} /><br />

      <label>First Name:</label><br />
      <input type="text" id="FirstName" value={firstName} onChange={handleChangeFirstName} /><br />

      <label>Last Name:</label><br />
      <input type="text" id="LastName" value={lastName} onChange={handleChangeLastName} /><br />

      <label>Standard:</label><br />
      <input type="text" id= "Standard" value={standard} onChange={handleChangeStandard}/><br />

      <label>Phone Number:</label><br />
      <input type="text" id="PhoneNumber"value={phoneNumber} onChange={handleChangePhoneNumber} /><br />

      <label>Address:</label><br />
      <input type="text" id="Address" value={address} onChange={handleChangeAddress}/><br />

      <button type="submit" onClick={handleSubmit}>Save (POST)</button>
      <button type="send" onClick={handlesubmit}>Update (PUT)</button>
      <button type="remove" onClick={handlesubmit}>Delete (DELETE)</button>
      <input
        type="button"
        value="Get Students (GET)"
        onclick="getStudents()"
      /> 
    </form>
</>)
}
export default Student
