import React, {use, useState} from "react";

const nonteachingStaffUrl = "https://localhost:7123/api/nonteachingstaff";

function nonTeachingStaff(){

    const [nonteachingStaff, setnonTeachingStaff] = useState({
        staffId : 0,
        Name: "",
        Department: "",
        Desgination: "",
        PhoneNumber: "",
    });

    const handleChange = (e)=>{
          console.log(e.target);

        const { id, name, value } = e.target;      
        setnonTeachingStaff({ ...nonteachingStaff, [name]: value });
    }

      const handleSubmit = async (e) => {        
        e.preventDefault();

        const res = await fetch(nonteachingStaffUrl, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(nonteachingStaff),
        });
        alert(res.ok ? "data saved successfully!" : "Error saving data");

      };
    return (<>

    <h2>Teaching Form</h2>

    
    <form  id ="form nonTeachingStaffRegistration">
      
      <label>Staff Id (for Update/Delete):</label><br />
      <input type="text" id="staffId" name="staffId" value={nonteachingStaff.staffId} onChange={handleChange} /><br />

      <label> Name:</label><br />
      <input type="text" id="Name" name="Name" value={nonteachingStaff.Name} onChange={handleChange} /><br />

      <label>Department:</label><br />
      <input type="text" id="Department" name="Department" value={nonteachingStaff.Department} onChange={handleChange} /><br />

      <label>Desgination:</label><br />
      <input type="text" id= "Desgination" name="Desgination" value={nonteachingStaff.Desgination} onChange={handleChange}/><br />

      <label>PhoneNumber:</label><br />
      <input type="text" id="PhoneNumber" name="PhoneNumber" value={nonteachingStaff.PhoneNumber} onChange={handleChange} /><br />


      <button type="submit" onClick={handleSubmit}>Save (POST)</button>
      <button type="button" onClick={handlesubmit}>Update (PUT)</button>
      <button type="button" onClick={handlesubmit}>Delete (DELETE)</button> 
      <input
        type="button"
        value="Get Students (GET)"
        onclick="getStudents()"
      />
    </form>
    </>);
}

export default nonTeachingStaff;
