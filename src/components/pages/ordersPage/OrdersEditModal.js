import "./ordersPage.scss";

import { useState } from "react";

import UploadFileButton from "../../buttons/uploadFileButton/UploadFileButton";
import AuthInput from "../../inputs/authInput/AuthInput";
import AuthLabel from "../../labels/authLabel/AuthLabel";
import ModalWindow from "../../modalWindow/ModalWindow";

import { ReactComponent as FileIcon } from "../../../resources/icons/buyPage/fileIcon.svg";
import MainButton from "../../buttons/mainButton/MainButton";
import ModalButtons from "../../modalWindow/ModalButtons";
import TextSubtitle from "../../texts/textSubtitle/TextSubtitle";

import * as Yup from "yup";

import { Formik } from "formik";
import formikOnFileChange from "../../../utils/formikOnFileChange";

const initialValues = {
    fileUrl: "",
    file: "",
};

const validationSchema = Yup.object({
    file: Yup.string().test(
        "file",
        "Введите URL файла или загрузите файл",
        function (value) {
            if (this.parent.fileUrl || value) {
                return true;
            }

            return false;
        }
    ),
    fileUrl: Yup.string().test(
        "file",
        "Введите URL файла или загрузите файл",
        function (value) {
            if (this.parent.file?.length || value?.length) {
                return true;
            }

            return false;
        }
    ),
});

const OrdersEditModal = ({ isOpen, handleModalClose }) => {
    return (
        <ModalWindow
            position="center"
            isOpen={isOpen}
            handleModalClose={handleModalClose}
            title="Изменение заказа"
            withBg
        >
            <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={(values, { setSubmitting }) => {
                    console.log(values);

                    setSubmitting(false);
                }}
            >
                {({
                    handleChange,
                    handleBlur,
                    handleSubmit,
                    values,
                    setFieldValue,
                    errors,
                    touched,
                }) => (
                    <>
                        <AuthLabel>Сменить файл</AuthLabel>

                        <div
                            style={{
                                display: "flex",
                                gap: "10px",
                            }}
                        >
                            <AuthInput
                                color="dark"
                                style={{ width: "100%", height: "40px" }}
                                name="fileUrl"
                                onChange={handleChange}
                                onBlur={handleBlur}
                                value={values.fileUrl}
                                placeholder="URL Файла"
                            />

                            <UploadFileButton
                                onFileChange={(file) => {
                                    formikOnFileChange(
                                        file,
                                        setFieldValue,
                                        "file"
                                    );
                                }}
                                name="file"
                            >
                                <FileIcon />
                            </UploadFileButton>
                        </div>
                        {errors.file && touched.file ? (
                            <TextSubtitle
                                className="order-edit__text-error"
                                color="error"
                            >
                                {errors.file}
                            </TextSubtitle>
                        ) : null}

                        <ModalButtons>
                            <MainButton onClick={handleModalClose}>
                                Отменить
                            </MainButton>
                            <MainButton onClick={handleSubmit}>
                                Сохранить
                            </MainButton>
                        </ModalButtons>
                    </>
                )}
            </Formik>
        </ModalWindow>
    );
};

export default OrdersEditModal;
