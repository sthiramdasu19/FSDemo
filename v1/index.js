 // ==================== API URLs ====================
      const studentUrl = "https://localhost:7123/api/Student";
      const teacherUrl = "https://localhost:7123/api/Teacher";
      const nonTeachingUrl = "https://localhost:7123/api/NonTeachingStaff";

      // ==================== STUDENT FUNCTIONS ====================
      async function saveStudent(event) {
        event.preventDefault();
        const student = {
          firstName: FirstName.value.trim(),
          lastName: LastName.value.trim(),
          standard: Standard.value.trim(),
          phoneNumber: PhoneNumber.value.trim(),
          address: Address.value.trim(),
        };
        const res = await fetch(studentUrl, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(student),
        });
        alert(res.ok ? "Student saved successfully!" : "Error saving student");
      }

      async function getStudents() {
        const res = await fetch(studentUrl);
        const data = await res.json();
        renderStudentTable(data);
      }

      async function updateStudent() {
        const id = StudentID.value.trim();
        if (!id) return alert("Enter Student ID to update");
        const student = {
          studentId: id,
          firstName: FirstName.value.trim(),
          lastName: LastName.value.trim(),
          standard: Standard.value.trim(),
          phoneNumber: PhoneNumber.value.trim(),
          address: Address.value.trim(),
        };
        const res = await fetch(studentUrl, {
          method: "PUT",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(student),
        });
        alert(res.ok ? "Student updated!" : "Error updating student");
      }

      async function deleteStudent() {
        const id = StudentID.value.trim();
        if (!id) return alert("Enter Student ID to delete");
        const res = await fetch(`${studentUrl}/${id}`, { method: "DELETE" });
        alert(res.ok ? "Student deleted!" : "Error deleting student");
      }

      function renderStudentTable(list) {
        let html = `<h3>Student Table</h3>
          <table><tr><th>ID</th><th>First Name</th><th>Last Name</th><th>Standard</th><th>Phone</th><th>Address</th></tr>`;
        list.forEach(
          (s) =>
            (html += `<tr>
              <td>${s.studentId}</td>
              <td>${s.firstName}</td>
              <td>${s.lastName}</td>
              <td>${s.standard}</td>
              <td>${s.phoneNumber}</td>
              <td>${s.address}</td>
            </tr>`)
        );
        html += "</table>";
        document.getElementById("studentTable").innerHTML = html;
      }

      // ==================== TEACHER FUNCTIONS ====================
      async function saveTeacher(event) {
        event.preventDefault();
        const teacher = {
          firstName: TFirstName.value.trim(),
          lastName: TLastName.value.trim(),
          subject: TSubject.value.trim(),
          qualification: TQualification.value.trim(),
        };
        const res = await fetch(teacherUrl, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(teacher),
        });
        alert(res.ok ? "Teacher saved successfully!" : "Error saving teacher");
      }

      async function getTeachers() {
        const res = await fetch(teacherUrl);
        const data = await res.json();
        renderTeacherTable(data);
      }

      async function updateTeacher() {
        const id = TeacherID.value.trim();
        if (!id) return alert("Enter Teacher ID to update");
        const teacher = {
          teacherId: id,
          firstName: TFirstName.value.trim(),
          lastName: TLastName.value.trim(),
          subject: TSubject.value.trim(),
          qualification: TQualification.value.trim(),
        };
        const res = await fetch(teacherUrl, {
          method: "PUT",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(teacher),
        });
        alert(res.ok ? "Teacher updated!" : "Error updating teacher");
      }

      async function deleteTeacher() {
        const id = TeacherID.value.trim();
        if (!id) return alert("Enter Teacher ID to delete");
        const res = await fetch(`${teacherUrl}/${id}`, { method: "DELETE" });
        alert(res.ok ? "Teacher deleted!" : "Error deleting teacher");
      }

      function renderTeacherTable(list) {
        let html = `<h3>Teaching Staff Table</h3>
          <table><tr><th>ID</th><th>First Name</th><th>Last Name</th><th>Subject</th><th>Qualification</th></tr>`;
        list.forEach(
          (s) =>
            (html += `<tr>
              <td>${s.teacherId}</td>
              <td>${s.firstName}</td>
              <td>${s.lastName}</td>
              <td>${s.subject}</td>
              <td>${s.qualification}</td>
            </tr>`)
        );
        html += "</table>";
        document.getElementById("teacherTable").innerHTML = html;
      }

      // ==================== NON-TEACHING STAFF FUNCTIONS ====================
      async function saveNonTeachingStaff(event) {
        event.preventDefault();
        const staff = {
          firstName: NTFirstName.value.trim(),
          lastName: NTLastName.value.trim(),
          qualification: NTQualification.value.trim(),
          designation: NTDesignation.value.trim(),
        };
        const res = await fetch(nonTeachingUrl, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(staff),
        });
        alert(res.ok ? "Non-Teaching Staff saved!" : "Error saving staff");
      }

      async function getNonTeachingStaff() {
        const res = await fetch(nonTeachingUrl);
        const data = await res.json();
        renderNonTeachingTable(data);
      }

      async function updateNonTeachingStaff() {
        const id = NTStaffID.value.trim();
        if (!id) return alert("Enter Staff ID to update");
        const staff = {
          ntStaffId: id,
          firstName: NTFirstName.value.trim(),
          lastName: NTLastName.value.trim(),
          qualification: NTQualification.value.trim(),
          designation: NTDesignation.value.trim(),
        };
        const res = await fetch(nonTeachingUrl, {
          method: "PUT",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(staff),
        });
        alert(res.ok ? "Non-Teaching Staff updated!" : "Error updating staff");
      }

      async function deleteNonTeachingStaff() {
        const id = NTStaffID.value.trim();
        if (!id) return alert("Enter Staff ID to delete");
        const res = await fetch(`${nonTeachingUrl}/${id}`, { method: "DELETE" });
        alert(res.ok ? "Staff deleted!" : "Error deleting staff");
      }

      function renderNonTeachingTable(list) {
        let html = `<h3>Non-Teaching Staff Table</h3>
          <table><tr><th>ID</th><th>First Name</th><th>Last Name</th><th>Qualification</th><th>Designation</th></tr>`;
        list.forEach(
          (s) =>
            (html += `<tr>
              <td>${s.ntStaffId ?? s.staffId ?? s.id}</td>
              <td>${s.firstName}</td>
              <td>${s.lastName}</td>
              <td>${s.qualification}</td>
              <td>${s.designation}</td>
            </tr>`)
        );
        html += "</table>";
        document.getElementById("nonTeachingTable").innerHTML = html;
      }