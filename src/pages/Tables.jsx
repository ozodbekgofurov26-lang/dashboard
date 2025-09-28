import React from "react";
import { Table, Toolbar } from "@mui/material";
import CustomizedTables from "../components/Table";
import StickyHeadTable from "../components/Tables1";
function Tables() {
  return (
    <div>
      <div className="tables">
        <div className="authors-tables">
          <CustomizedTables />
        </div>
        <div className="projects-tables">
          <StickyHeadTable />
        </div>
      </div>
    </div>
  );
}

export default Tables;
