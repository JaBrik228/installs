import "./changePasswordForm.scss";

import { Formik } from "formik";

import AuthLabel from "../labels/authLabel/AuthLabel";
import AuthInput from "../inputs/authInput/AuthInput";
import MainButton from "../buttons/mainButton/MainButton";
import AuthLink from "../links/authLink/AuthLink";
import TextSubtitle from "../texts/textSubtitle/TextSubtitle";
import useShowLoading from "../../hooks/useShowLoading";

import * as Yup from "yup";

import { useDispatch } from "react-redux";
import ModalWindow from "../modalWindow/ModalWindow";

const initialValues = {
    oldPassword: "",
    newPassword: "",
    newPasswordCheck: "",
};

const validationSchema = Yup.object().shape({
    login: Yup.string().required("Пожалуйста, введите ваш логин"),
    password: Yup.string().required("Пожалуйста, введите ваш пароль"),
});

const errorStyle = {
    marginLeft: "12px",
};

const ChangePasswordForm = ({ isOpen, handleClose }) => {
    const dispatch = useDispatch();

    const setLoading = useShowLoading();

    return (
        <ModalWindow
            style={{
                padding: "60px 0",
            }}
            bgColor="dark"
            withBg
            title="Сброс пароля"
            isOpen={isOpen}
            handleModalClose={handleClose}
            position="center"
        >
            <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={(values, { setSubmitting, setFieldError }) => {
                    console.log(values);
                    handleClose();
                    setSubmitting(false);
                }}
            >
                {({
                    isSubmitting,
                    handleSubmit,
                    handleChange,
                    handleBlur,
                    values,
                    errors,
                    touched,
                }) => (
                    <form onSubmit={handleSubmit}>
                        <AuthLabel>Старый пароль</AuthLabel>
                        <AuthInput
                            onBlur={handleBlur}
                            name="oldPassword"
                            value={values.oldPassword}
                            onChange={handleChange}
                            placeholder="Старый пароль"
                        />
                        <TextSubtitle style={errorStyle} color="error">
                            {touched.oldPassword && errors.oldPassword}
                        </TextSubtitle>

                        <AuthLabel>Новый пароль</AuthLabel>
                        <AuthInput
                            name="newPassword"
                            onChange={handleChange}
                            onBlur={handleBlur}
                            value={values.newPassword}
                            type="password"
                            placeholder="Новый пароль"
                        />
                        <TextSubtitle color="error" style={errorStyle}>
                            {touched.newPassword && errors.newPassword}
                        </TextSubtitle>

                        <AuthLabel>Повторите новый пароль</AuthLabel>
                        <AuthInput
                            name="newPassword"
                            onChange={handleChange}
                            onBlur={handleBlur}
                            value={values.newPasswordCheck}
                            type="password"
                            placeholder="Повторите новый пароль"
                        />
                        <TextSubtitle color="error" style={errorStyle}>
                            {touched.newPasswordCheck &&
                                errors.newPasswordCheck}
                        </TextSubtitle>

                        <div className="changepass-buttons__wrapper">
                            <MainButton
                                onClick={handleClose}
                                isSelected
                                withoutBg
                            >
                                Отмена
                            </MainButton>
                            <MainButton disabled={isSubmitting} type="submit">
                                Сохранить
                            </MainButton>
                        </div>
                    </form>
                )}
            </Formik>
        </ModalWindow>
    );
};

export default ChangePasswordForm;
