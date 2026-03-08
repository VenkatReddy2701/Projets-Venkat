import React from "react";

const InvoiceBuilder= () => {
  return (
    <div>
      <h1>Job Vacancy</h1>
      <form>
        <fieldset>
          <legend>Company Details</legend>
          <p>
            Company Name:
            <input type="text" placeholder="Enter name" />
            &nbsp;
            Company Email:
            <input type="email" placeholder="Enter your email" />
          </p>
          <p>
            Company type:
            <select name="type" required>
              <option value="sole proprietorship">Sole Proprietorship</option>
              <option value="corporation">Corporation</option>
              <option value="franchise">Franchise</option>
              <option value="partnership">Partnership</option>
              <option value="others">Others</option>
            </select>
            &nbsp;&nbsp;&nbsp;&nbsp;
            Company Mobile No:
            <input
              type="tel"
              placeholder="Enter here"
              maxLength="10"
              minLength="10"
            />
          </p>
        </fieldset>

        <fieldset>
          <legend>Address Details</legend>
          Door No:
          <input type="tel" />
          &nbsp;&nbsp;&nbsp;&nbsp;
          Select City:
          <select name="city" required>
            <option value="Kadapa">Kadapa</option>
            <option value="Kurnool">Kurnool</option>
            <option value="Krishna">Krishna</option>
            <option value="Tirupati">Tirupati</option>
            <option value="Visakhapatnam">Visakhapatnam</option>
            <option value="Others">Others</option>
          </select>
          <br />
          <br />
          Pincode:
          <input type="tel" />
          &nbsp;&nbsp;&nbsp;&nbsp;
          State:
          <input type="text" value="Andhra Pradesh" disabled />
        </fieldset>

        <fieldset>
          <legend>In-charge Details</legend>
          Employee Name:
          <input type="text" required placeholder="Enter your full name" />
          &nbsp;&nbsp;&nbsp;&nbsp;
          Designation:
          <input type="text" placeholder="Designation" />
          <br />
          <br />
          Contact Number:
          <input type="tel" placeholder="Enter here" minLength="10" maxLength="10" />
          &nbsp;&nbsp;&nbsp;&nbsp;
          Email:
          <input type="email" placeholder="Enter your email" />
        </fieldset>

        <fieldset>
          <legend>In-charge 2 Details</legend>
          Employee Name:
          <input type="text" placeholder="Enter your full name" />
          &nbsp;&nbsp;&nbsp;&nbsp;
          Designation:
          <input type="text" placeholder="Designation" />
          <br />
          <br />
          Contact Number:
          <input type="tel" placeholder="Enter here" minLength="10" maxLength="10" />
          &nbsp;&nbsp;&nbsp;&nbsp;
          Email:
          <input type="email" placeholder="Enter your email" />
        </fieldset>

        <fieldset>
          <button type="button">Add Position</button>
        </fieldset>

        <fieldset>
          Total Vacancy Count:
          <input type="tel" value="0" disabled />
          <input type="submit" />
        </fieldset>
      </form>
    </div>
  );
};

export default InvoiceBuilder;
