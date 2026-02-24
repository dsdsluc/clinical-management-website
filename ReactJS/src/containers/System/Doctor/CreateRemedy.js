import { useState, useEffect } from "react";
import { FormattedMessage } from "react-intl";
import "./CreateRemedy.scss";
import { toast } from "react-toastify";
import { CommonUtils } from "../../../utils";
import { filterDrugs } from "../../../services/drugService";
import {
  getBookingById,
  postCreateRemedy,
} from "../../../services/userService";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import LoadingOverlay from "react-loading-overlay";
import ClimbingBoxLoader from "react-spinners/ClimbingBoxLoader";

export default function CreateRemedy() {
  const { bookingId } = useParams();
  const { userInfo, language } = useSelector((state) => ({
    userInfo: state.user.userInfo,
    language: state.app.language,
  }));

  const [email, setEmail] = useState("");
  const [description, setDescription] = useState("");
  const [patientName, setPatientName] = useState("");
  const [queryDrug, setQueryDrug] = useState("");
  const [drugs, setDrugs] = useState([]);
  const [selectedDrugs, setSelectedDrugs] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const [doctorId, setDoctorId] = useState("");
  const [patientId, setPatientId] = useState("");
  const [date, setDate] = useState("");
  const [token, setToken] = useState("");
  const [timeType, setTimeType] = useState("");
  const [reason, setReason] = useState("");

  const units = [
    { key: "pill", valueVi: "Viên", valueEn: "Pill" },
    { key: "package", valueVi: "Gói", valueEn: "Package" },
    { key: "bottle", valueVi: "Chai", valueEn: "Bottle" },
    { key: "tube", valueVi: "Ống", valueEn: "Tube" },
    { key: "set", valueVi: "Bộ", valueEn: "Set" },
  ];

  // Fetch initial data
  useEffect(() => {
    const fetchData = async () => {
      const drugRes = await filterDrugs({ name: "" });
      if (drugRes) {
        const rebuild = drugRes.map((d) => ({
          ...d,
          description_usage: "",
          unit: "",
          amount: 0,
        }));
        setDrugs(rebuild);
      }

      const bookingRes = await getBookingById(bookingId);
      if (bookingRes?.data) {
        const data = bookingRes.data;
        setEmail(data.patientData?.email || "");
        setPatientName(data.patientName || "");
        setDoctorId(data.doctorId);
        setPatientId(data.patientId);
        setDate(data.date);
        setToken(data.token);
        setTimeType(data.timeType);
        setReason(data.patientReason || "");
      }
    };

    fetchData();
  }, [bookingId]);

  const handleAddDrug = (drug) => {
    if (selectedDrugs.find((d) => d.id === drug.id)) return;

    setSelectedDrugs([
      ...selectedDrugs,
      { ...drug, description_usage: "", unit: "", amount: 0 },
    ]);
  };

  const handleRemoveDrug = (id) => {
    setSelectedDrugs(selectedDrugs.filter((d) => d.id !== id));
  };

  const handleUpdateDrug = (id, field, value) => {
    const updated = selectedDrugs.map((d) =>
      d.id === id ? { ...d, [field]: value } : d,
    );
    setSelectedDrugs(updated);
  };

  const handleCreateRemedy = async () => {
    setIsLoading(true);

    const doctorName =
      (userInfo?.lastName || "") + " " + (userInfo?.firstName || "");

    const res = await postCreateRemedy({
      email,
      description,
      doctorId,
      patientId,
      timeType,
      date,
      token,
      language,
      patientName,
      doctorName,
      selectedDrugs,
      patientReason: reason,
    });

    setIsLoading(false);

    if (res?.errCode === 0) {
      toast.success(
        language === "en"
          ? "Create remedy succeed!"
          : "Tạo đơn thuốc thành công!",
      );
    } else {
      toast.error(
        language === "en" ? "Something went wrong!" : "Có lỗi xảy ra!",
      );
    }
  };

  const filteredDrugs = drugs.filter((d) =>
    d.name.toLowerCase().includes(queryDrug.toLowerCase()),
  );

  return (
    <LoadingOverlay
      active={isLoading}
      spinner={<ClimbingBoxLoader color={"#86e7d4"} size={15} />}
    >
      <div className="row">
        <div className="col-12">
          <h5>
            <FormattedMessage id="admin.manage-drug.create-prescription" />
          </h5>
        </div>

        <div className="col-8">
          <input className="form-control mb-2" value={email} disabled />
          <input className="form-control mb-2" value={patientName} disabled />

          {selectedDrugs.map((drug) => (
            <div key={drug.id} className="mb-2 d-flex gap-2">
              <input className="form-control" value={drug.name} readOnly />

              <select
                className="form-control"
                value={drug.unit}
                onChange={(e) =>
                  handleUpdateDrug(drug.id, "unit", e.target.value)
                }
              >
                <option value="">
                  {language === "en" ? "Units" : "Đơn vị"}
                </option>
                {units.map((u) => (
                  <option key={u.key} value={u.key}>
                    {language === "vi" ? u.valueVi : u.valueEn}
                  </option>
                ))}
              </select>

              <input
                type="number"
                className="form-control"
                value={drug.amount}
                onChange={(e) =>
                  handleUpdateDrug(drug.id, "amount", e.target.value)
                }
              />

              <input
                className="form-control"
                placeholder={
                  language === "en" ? "Usage instruction" : "Hướng dẫn sử dụng"
                }
                value={drug.description_usage}
                onChange={(e) =>
                  handleUpdateDrug(drug.id, "description_usage", e.target.value)
                }
              />

              <button
                className="btn btn-danger"
                onClick={() => handleRemoveDrug(drug.id)}
              >
                X
              </button>
            </div>
          ))}

          <textarea
            className="form-control mt-3"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button className="btn btn-primary mt-3" onClick={handleCreateRemedy}>
            <FormattedMessage id="admin.manage-drug.btn-create" />
          </button>
        </div>

        <div className="col-4">
          <input
            className="form-control mb-2"
            value={queryDrug}
            onChange={(e) => setQueryDrug(e.target.value)}
            placeholder="Search drug..."
          />

          <ul className="list-group">
            {filteredDrugs.map((drug) => (
              <li
                key={drug.id}
                className="list-group-item pointer"
                onClick={() => handleAddDrug(drug)}
              >
                {drug.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </LoadingOverlay>
  );
}
