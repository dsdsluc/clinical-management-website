import { useState, useEffect } from "react";
import { FormattedMessage } from "react-intl";
import { useHistory } from "react-router-dom"; // ✅ v5
import { useDispatch, useSelector } from "react-redux";
import * as actions from "../../../../../store/actions";
import { CommonUtils } from "../../../../../utils";
import { toast } from "react-toastify";
import Lightbox from "react-image-lightbox";
import "react-image-lightbox/style.css";

export default function CreateUser() {
  const dispatch = useDispatch();
  const history = useHistory(); // ✅ v5

  const { language, genders, roles, positions } = useSelector((state) => ({
    language: state.app.language,
    genders: state.admin.genders,
    roles: state.admin.roles,
    positions: state.admin.positions,
  }));

  const [previewImgURL, setPreviewImgURL] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    firstName: "",
    lastName: "",
    phoneNumber: "",
    address: "",
    gender: "",
    position: "",
    role: "",
    avatar: "",
    status: 0,
  });

  useEffect(() => {
    dispatch(actions.fetchGenderStart());
    dispatch(actions.fetchPositionStart());
    dispatch(actions.fetchRoleStart());
  }, [dispatch]);

  const handleChangeInput = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleChangeImage = async (event) => {
    const file = event.target.files[0];
    if (file) {
      const base64 = await CommonUtils.getBase64(file);
      const objectUrl = URL.createObjectURL(file);

      setPreviewImgURL(objectUrl);
      setFormData((prev) => ({
        ...prev,
        avatar: base64,
      }));
    }
  };

  const validateInput = () => {
    const requiredFields = [
      "email",
      "password",
      "firstName",
      "lastName",
      "phoneNumber",
      "address",
      "gender",
      "role",
      "position",
    ];

    for (let field of requiredFields) {
      if (!formData[field]) {
        toast.warn(
          language === "vi"
            ? "Bạn chưa nhập đủ thông tin"
            : "Please fill all required fields",
        );
        return false;
      }
    }
    return true;
  };

  const handleSaveUser = async () => {
    if (!validateInput()) return;

    try {
      await dispatch(
        actions.createNewUser({
          email: formData.email,
          password: formData.password,
          firstName: formData.firstName,
          lastName: formData.lastName,
          address: formData.address,
          phonenumber: formData.phoneNumber,
          gender: formData.gender,
          roleId: formData.role,
          positionId: formData.position,
          avatar: formData.avatar,
          status: formData.status,
        }),
      );

      toast.success(
        language === "vi"
          ? "Tạo người dùng thành công"
          : "User created successfully",
      );

      history.push("/admin-dashboard/user"); // ✅ v5
    } catch (error) {
      toast.error(
        language === "vi" ? "Tạo người dùng thất bại" : "Create user failed",
      );
    }
  };

  return (
    <div className="container">
      <button className="btn btn-primary" onClick={handleSaveUser}>
        <FormattedMessage id="manage-user.add" />
      </button>
    </div>
  );
}
