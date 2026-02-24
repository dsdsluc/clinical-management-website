import { useState, useEffect } from "react";
import { FormattedMessage } from "react-intl";
import { useParams, useHistory } from "react-router-dom";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

import { getDrugInfoById, editDrug } from "../../../../../services/drugService";

export default function EditDrug() {
  const [name, setName] = useState("");

  const history = useHistory(); // ✅ v5
  const { drugId } = useParams();

  const { language } = useSelector((state) => ({
    language: state.app.language,
  }));

  // ✅ Không dùng async trực tiếp trong useEffect
  useEffect(() => {
    const fetchData = async () => {
      try {
        let res = await getDrugInfoById(drugId);
        if (res) {
          setName(res.name);
        }
      } catch (error) {
        toast.error("Load drug failed!");
      }
    };

    if (drugId) {
      fetchData();
    }
  }, [drugId]);

  const handleOnChangeInput = (event) => {
    setName(event.target.value);
  };

  const handleEditDrug = async () => {
    try {
      if (!name.trim()) {
        toast.error("Drug name is required!");
        return;
      }

      let res = await editDrug({ id: drugId, name });

      if (res) {
        const message =
          language === "en"
            ? "Update drug succeed!"
            : "Cập nhật thuốc thành công!";

        toast.success(message);

        setTimeout(() => {
          history.push("/admin-dashboard/manage-drug"); // ✅ v5
        }, 1000);
      }
    } catch (error) {
      toast.error("Update drug failed!");
    }
  };

  return (
    <div>
      <div className="title mb-60">
        <FormattedMessage id="admin.manage-drug.edit-drug" />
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
              placeholder="Enter name drug"
              onChange={handleOnChangeInput}
            />
          </div>

          <button
            type="button"
            className="btn btn-primary"
            onClick={handleEditDrug}
          >
            <FormattedMessage id="admin.manage-drug.update" />
          </button>
        </div>
      </div>
    </div>
  );
}
