import React from 'react';
import { Modal, Form, Input, Select, Button, Upload, message } from 'antd';
import { useDispatch } from 'react-redux';
import { addProduct } from '../store/productsSlice';

const { Dragger } = Upload;

const AddProductModal = ({ visible, onClose, onSuccess }) => {
    const [form] = Form.useForm();
    const dispatch = useDispatch();

    const handleFinish = (values) => {
        dispatch(addProduct({
            id: Math.random().toString(36).substr(2, 9),
            name: values.productName,
            category: values.category,
            processingTime: values.processingTime,
            price: Number(values.price),
            image: '',
            status: 'Active'
        }));

        form.resetFields();
        onClose();

        if (onSuccess) {
            onSuccess();
        } else {
            message.success('Product added successfully!');
        }
    };

    const Label = ({ text }) => (
        <span className="text-[13px] font-medium text-zinc-900">
            {text} <span className="text-red-500">*</span>
        </span>
    );

    return (
        <Modal
            open={visible}
            onCancel={onClose}
            footer={null}
            width={undefined}
            className="w-full max-w-[95%] sm:max-w-4xl"
            closable={false}
            centered
            styles={{
                body: { padding: 0, backgroundColor: '#F9FAFB', borderRadius: '12px', overflow: 'hidden' }
            }}
        >
            <div className="px-6 py-4 bg-white flex justify-between items-center border-b border-zinc-100">
                <div>
                    <h2 className="text-base sm:text-lg font-semibold text-zinc-900 m-0 mb-1 leading-tight">Add Product</h2>
                    <p className="text-[11px] sm:text-[13px] text-zinc-500 m-0">
                        Provide product details, images, and pricing to make your Product available on the platform
                    </p>
                </div>
                <Button
                    icon={<span className="text-base">✕</span>}
                    onClick={onClose}
                    type="text"
                    className="w-8 h-8 flex justify-center items-center text-zinc-400 rounded-md"
                />
            </div>

            <Form form={form} layout="vertical" onFinish={handleFinish} requiredMark={false} className="p-5 px-6">
                <div className="flex flex-col lg:flex-row gap-5">
                    <div className="flex-[1.2] bg-white border border-zinc-200 rounded-lg p-4">
                        <h3 className="text-[15px] font-semibold text-zinc-900 m-0 mb-4">General Information</h3>
                        <Form.Item label={<Label text="Name" />} name="productName" rules={[{ required: true, message: 'Required' }]} className="mb-3">
                            <Input placeholder="Product Name" className="rounded-md" />
                        </Form.Item>
                        <Form.Item label={<Label text="Description" />} name="description" rules={[]} className="mb-3">
                            <Input.TextArea rows={4} placeholder="Add Description........." className="rounded-md resize-none" />
                        </Form.Item>
                        <Form.Item label={<Label text="Category" />} name="category" rules={[{ required: true, message: 'Required' }]} className="mb-3">
                            <Select placeholder="Select" className="rounded-md">
                                <Select.Option value="Beauty">Beauty</Select.Option>
                                <Select.Option value="Fragrances">Fragrances</Select.Option>
                                <Select.Option value="Furniture">Furniture</Select.Option>
                                <Select.Option value="Groceries">Groceries</Select.Option>
                            </Select>
                        </Form.Item>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-0">
                            <Form.Item label={<Label text="Processing Time" />} name="processingTime" rules={[]} className="mb-3 sm:mb-0">
                                <Input placeholder="Enter Time" className="rounded-md" />
                            </Form.Item>
                            <Form.Item label={<Label text="Price" />} name="price" rules={[]} className="mb-0">
                                <Input type="number" placeholder="$ Enter Price" className="rounded-md" />
                            </Form.Item>
                        </div>
                    </div>

                    <div className="flex-1 bg-white border border-zinc-200 rounded-lg p-4 h-fit">
                        <h3 className="text-[15px] font-semibold text-zinc-900 m-0 mb-4">Product Media</h3>
                        <Form.Item label={<Label text="Product Photos" />} name="image" rules={[]} className="mb-0">
                            <Dragger
                                name="file"
                                multiple={false}
                                className="bg-zinc-50 border border-zinc-200 border-dashed rounded-lg py-6"
                            >
                                <div className="flex flex-col items-center justify-center">
                                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex justify-center items-center mb-3">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M7 16H17M7 16C5.89543 16 5 15.1046 5 14V6C5 4.89543 5.89543 4 7 4H10.5858C10.851 4 11.1054 4.10536 11.2929 4.29289L13.7071 6.70711C13.8946 6.89464 14.149 7 14.4142 7H17C18.1046 7 19 7.89543 19 9V14C19 15.1046 18.1046 16 17 16" stroke="#A855F7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M12 9V13M10 11H14" stroke="#A855F7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <p className="text-[13px] text-zinc-700 m-0 mb-1">
                                        Drop your Images, or <span className="text-purple-500 font-medium">Click to Browse</span>
                                    </p>
                                    <p className="text-[11px] text-zinc-400 m-0">
                                        1600 × 1200 (4:3) recommended, up to 10MB
                                    </p>
                                </div>
                            </Dragger>
                        </Form.Item>
                    </div>
                </div>

                <div className="flex justify-end gap-3 mt-5 pt-4 border-t border-zinc-100">
                    <Button onClick={onClose} className="rounded-md font-medium text-zinc-700 border-zinc-300 w-full sm:w-35 h-9.5">
                        Cancel
                    </Button>
                    <Button type="primary" htmlType="submit" className="bg-primary rounded-md font-medium shadow-none border-none w-full sm:w-35 h-9.5">
                        Add Product
                    </Button>
                </div>
            </Form>
        </Modal>
    );
};

export default AddProductModal;
