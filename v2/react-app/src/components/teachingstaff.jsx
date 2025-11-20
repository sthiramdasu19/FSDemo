import React, {use, useState} from "react";

const teachingStaffUrl = "https://localhost:7123/api/teachingstaff";

function TeachingStaff(){

    const [teachingStaff, setTeachingStaff] = useState({
        staffId : 0,
        firstName: "",
        lastName: "",
        qualification: "",
        desgination: "",
    });

    const handleChange = (e)=>{
          console.log(e.target);

        const { id, name, value } = e.target;      
        setTeachingStaff({ ...teachingStaff, [name]: value });
    }

      const handleSubmit = async (e) => {        
        e.preventDefault();

        const res = await fetch(teachingStaffUrl, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(teachingStaff),
        });
        alert(res.ok ? "Teacher saved successfully!" : "Error saving teacher");

      };
    return (<>

    <h2>Teaching Form</h2>

    
    <form  id="formTeachingStaffRegistration">
      <label>Staff Id (for Update/Delete):</label><br />
      <input type="text" id="staffId" name="staffId" value={teachingStaff.staffId} onChange={handleChange} /><br />

      <label>First Name:</label><br />
      <input type="text" id="FirstName" name="firstName" value={teachingStaff.firstName} onChange={handleChange} /><br />

      <label>Last Name:</label><br />
      <input type="text" id="LastName" name="lastName" value={teachingStaff.lastName} onChange={handleChange} /><br />

      <label>Qualification:</label><br />
      <input type="text" id= "Qualification" name="qualification" value={teachingStaff.qualification} onChange={handleChange}/><br />

      <label>Desgination:</label><br />
      <input type="text" id="desgination" name="desgination" value={teachingStaff.desgination} onChange={handleChange} /><br />


      <button type="submit" onClick={handleSubmit}>Save (POST)</button>
      {/* <button type="button" onClick="updateStudent()">Update (PUT)</button>
      <button type="button" onClick="deleteStudent()">Delete (DELETE)</button> */}
      {/* <input
        type="button"
        value="Get Students (GET)"
        onclick="getStudents()"
      /> */}
    </form>
    </>);
}

export default TeachingStaff;