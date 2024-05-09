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

import { FileUploader } from "react-drag-drop-files";
import FileUploaderDragDrop from "../../inputs/fileUploaderDragDrop/FileUploaderDragDrop";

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

const fileTypes = ["EXE"];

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

                        <FileUploaderDragDrop
                            handleChange={(file) =>
                                formikOnFileChange(file, setFieldValue, "file")
                            }
                            name="file"
                            fileTypes={fileTypes}
                        />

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
