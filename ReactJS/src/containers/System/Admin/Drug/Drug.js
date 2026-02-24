import { useState, useEffect } from "react";
import { FormattedMessage } from "react-intl";
import { useHistory } from "react-router-dom";
import { useSelector } from "react-redux";

import { filterDrugs, deleteDrugById } from "../../../../services/drugService";

import { toast } from "react-toastify";

export default function Drug() {
  const [drugs, setDrugs] = useState([]);
  const [name, setName] = useState("");

  const { language } = useSelector((state) => ({
    language: state.app.language,
  }));

  const history = useHistory(); // ✅ v5

  // ✅ FIX useEffect async
  useEffect(() => {
    const fetchDrugs = async () => {
      try {
        let res = await filterDrugs({ name: "" });
        if (res) setDrugs([...res].reverse());
      } catch (error) {
        toast.error("Load drugs failed!");
      }
    };

    fetchDrugs();
  }, []);

  const handleOnChangeInput = (event) => {
    setName(event.target.value);
  };

  const handleFilter = async () => {
    try {
      let res = await filterDrugs({ name });
      if (res) setDrugs(res);
    } catch (error) {
      toast.error("Filter failed!");
    }
  };

  const handleReload = async () => {
    try {
      setName("");
      let res = await filterDrugs({ name: "" });
      if (res) setDrugs([...res].reverse());
    } catch (error) {
      toast.error("Reload failed!");
    }
  };

  const handleDeleteDrug = async (drugId) => {
    try {
      await deleteDrugById(drugId);
      toast.success("Delete successful!");
      handleReload();
    } catch (error) {
      toast.error("Delete failed!");
    }
  };

  return (
    <div>
      <div className="title mb-60">
        <FormattedMessage id="admin.manage-drug.title" />
      </div>

      {/* FILTER */}
      <div className="row mb-60 p-15">
        <div className="col-12">
          <h3 className="mt-8">
            <FormattedMessage id="medical-history.filters" />
          </h3>
        </div>

        <div className="col-3">
          <div className="form-group">
            <label htmlFor="name">
              <FormattedMessage id="admin.manage-doctor.name" />
            </label>
            <input
              type="text"
              value={name}
              className="form-control"
              id="name"
              onChange={handleOnChangeInput}
            />
          </div>
        </div>

        <div className="col-12">
          <button
            type="button"
            className="btn btn-primary pointer"
            onClick={handleFilter}
          >
            <FormattedMessage id="medical-history.apply" />
          </button>
        </div>
      </div>

      {/* ACTION BUTTONS */}
      <div className="row">
        <div className="col-12 text-right mb-16">
          <button
            type="button"
            className="btn btn-primary pointer mr-5"
            onClick={() => history.push("/admin-dashboard/manage-drug/create")}
          >
            <i className="fas fa-plus-circle mr-5"></i>
            <FormattedMessage id="manage-user.btn-create" />
          </button>

          <button
            type="button"
            className="btn btn-primary pointer"
            onClick={handleReload}
          >
            <i className="fas fa-sync-alt mr-5"></i>
            <FormattedMessage id="medical-history.reset" />
          </button>
        </div>
      </div>

      {/* TABLE */}
      <table className="table table-striped">
        <thead>
          <tr>
            <th>#</th>
            <th>
              <FormattedMessage id="admin.manage-doctor.name" />
            </th>
            <th className="text-right">&nbsp;</th>
          </tr>
        </thead>

        <tbody>
          {drugs.map((drug, index) => (
            <tr key={drug.id}>
              <td>{index + 1}</td>
              <td>{drug.name}</td>
              <td className="text-right">
                <button
                  className="btn-edit"
                  onClick={() =>
                    history.push(`/admin-dashboard/manage-drug/edit/${drug.id}`)
                  }
                >
                  <i className="fas fa-pencil-alt"></i>
                </button>

                <button
                  className="btn-delete"
                  onClick={() => handleDeleteDrug(drug.id)}
                >
                  <i className="fas fa-trash"></i>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
