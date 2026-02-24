import { useState, useEffect } from "react";
import { FormattedMessage } from "react-intl";
import { useHistory } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { LANGUAGES, CommonUtils } from "../../../../../utils";
import * as actions from "../../../../../store/actions";
import { toast } from "react-toastify";
import Lightbox from "react-image-lightbox";
import "react-image-lightbox/style.css";

export default function CreateUser() {
  const dispatch = useDispatch();
  const history = useHistory(); // ✅ v5

  const { language, genderRedux, roleRedux, positionRedux } = useSelector(
    (state) => ({
      language: state.app.language,
      genderRedux: state.admin.genders,
      roleRedux: state.admin.roles,
      positionRedux: state.admin.positions,
    }),
  );

  const [genderArr, setGenderArr] = useState([]);
  const [positionArr, setPositionArr] = useState([]);
  const [roleArr, setRoleArr] = useState([]);
  const [previewImgURL, setPreviewImgURL] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [address, setAddress] = useState("");
  const [gender, setGender] = useState("");
  const [position, setPosition] = useState("");
  const [role, setRole] = useState("");
  const [avatar, setAvatar] = useState("");
  const [status, setStatus] = useState(0);

  // Fetch dropdown data
  useEffect(() => {
    dispatch(actions.fetchGenderStart());
    dispatch(actions.fetchPositionStart());
    dispatch(actions.fetchRoleStart());
  }, [dispatch]);

  // Update local state when redux changes
  useEffect(() => {
    setGenderArr(genderRedux);
    setPositionArr(positionRedux);
    setRoleArr(roleRedux);
  }, [genderRedux, positionRedux, roleRedux]);

  const onChangeInput = (event, setter) => {
    setter(event.target.value);
  };

  const handleOnChangeImage = async (event) => {
    const file = event.target.files[0];
    if (file) {
      const base64 = await CommonUtils.getBase64(file);
      const objectUrl = URL.createObjectURL(file);
      setPreviewImgURL(objectUrl);
      setAvatar(base64);
    }
  };

  const checkValidateInput = () => {
    const arrCheck = [
      email,
      password,
      firstName,
      lastName,
      phoneNumber,
      address,
    ];

    for (let item of arrCheck) {
      if (!item) {
        toast.warn(
          language === "vi" ? "Bạn chưa nhập đủ thông tin" : "Missing input",
        );
        return false;
      }
    }
    return true;
  };

  const handleSaveUser = () => {
    if (!checkValidateInput()) return;

    dispatch(
      actions.createNewUser({
        email,
        password,
        firstName,
        lastName,
        address,
        phonenumber: phoneNumber,
        gender,
        roleId: role,
        positionId: position,
        avatar,
        status,
      }),
    );

    toast.success(
      language === "vi"
        ? "Tạo người dùng thành công"
        : "User created successfully",
    );

    setTimeout(() => {
      history.push("/admin-dashboard/user"); // ✅ v5
    }, 1000);
  };

  return (
    <div>
      <div className="title mb-60">
        <FormattedMessage id="manage-user.title-create-user" />
      </div>

      <div className="row">
        <div className="col-3">
          <label>
            <FormattedMessage id="manage-user.email" />
          </label>
          <input
            className="form-control"
            type="email"
            value={email}
            onChange={(e) => onChangeInput(e, setEmail)}
          />
        </div>

        <div className="col-3">
          <label>
            <FormattedMessage id="manage-user.password" />
          </label>
          <input
            className="form-control"
            type="password"
            value={password}
            onChange={(e) => onChangeInput(e, setPassword)}
          />
        </div>

        <div className="col-3">
          <label>
            <FormattedMessage id="manage-user.first-name" />
          </label>
          <input
            className="form-control"
            type="text"
            value={firstName}
            onChange={(e) => onChangeInput(e, setFirstName)}
          />
        </div>

        <div className="col-3">
          <label>
            <FormattedMessage id="manage-user.last-name" />
          </label>
          <input
            className="form-control"
            type="text"
            value={lastName}
            onChange={(e) => onChangeInput(e, setLastName)}
          />
        </div>

        <div className="col-12 mt-3">
          <button className="btn btn-primary" onClick={handleSaveUser}>
            <FormattedMessage id="manage-user.add" />
          </button>
        </div>
      </div>

      {isOpen && (
        <Lightbox
          mainSrc={previewImgURL}
          onCloseRequest={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}
