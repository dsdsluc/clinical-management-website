import { useState } from "react";
import { FormattedMessage } from "react-intl";
import { useHistory } from "react-router-dom";
import { useSelector } from "react-redux";

import { createDrug } from "../../../../../services/drugService";
import { toast } from "react-toastify";

export default function CreateDrug() {
  const [name, setName] = useState("");

  const { language } = useSelector((state) => ({
    language: state.app.language,
  }));

  const history = useHistory(); // ✅ v5

  const handleOnChangeInput = (event) => {
    setName(event.target.value);
  };

  const handleCreateDrug = async () => {
    try {
      if (!name.trim()) {
        toast.error("Drug name is required!");
        return;
      }

      let res = await createDrug({ name });

      if (res) {
        const message =
          language === "en"
            ? "Create new drug succeed!"
            : "Thêm thuốc thành công!";

        toast.success(message);

        setName("");

        // ✅ dùng history thay vì window.location
        setTimeout(() => {
          history.push("/admin-dashboard/manage-drug");
        }, 1000);
      }
    } catch (error) {
      toast.error("Create drug failed!");
    }
  };

  return (
    <div>
      <div className="title mb-60">
        <FormattedMessage id="admin.manage-drug.create-drugs" />
      </div>

      <div className="row">
        <div className="col-6">
          <div className="form-group">
            <label htmlFor="name">
              <FormattedMessage id="admin.manage-drug.name-drug" />
            </label>

            <input
              type="text"
              value={name}
              className="form-control"
              id="name"
              onChange={handleOnChangeInput}
            />
          </div>

          <button
            type="button"
            className="btn btn-primary"
            onClick={handleCreateDrug}
          >
            <FormattedMessage id="admin.manage-drug.create" />
          </button>
        </div>
      </div>
    </div>
  );
}
