import React from 'react';
import { Modal, Form, Input, Select, Button, Row, Col, Typography } from 'antd';
import { useDispatch } from 'react-redux';
import { placeOrder } from '../store/sendItemsSlice';

const { Text } = Typography;

const RecipientFormModal = ({ visible, item, options, onClose, onSuccess }) => {
    const [form] = Form.useForm();
    const dispatch = useDispatch();

    if (!item) return null;

    const handleFinish = (values) => {
        dispatch(placeOrder({
            id: Math.random().toString(36).substr(2, 9),
            itemId: item.id,
            selectedSize: options?.size?.toString(),
            selectedColor: options?.color || undefined,
            recipient: values
        }));
        form.resetFields();
        onSuccess();
    };

    return (
        <Modal
            title="Recipient Details"
            open={visible}
            onCancel={onClose}
            footer={null}
            width={undefined}
            className="w-full max-w-[95%] sm:max-w-2xl"
            style={{ top: 20 }}
            maskClosable={true}
            styles={{ header: { borderBottom: '1px solid #F3F4F6', paddingBottom: '12px' } }}
        >
            <div className="flex flex-col lg:flex-row gap-6 mt-4">
                <div className="w-full lg:w-45 bg-bg-main p-3 rounded-lg self-start">
                    <div className="h-40 lg:h-30 bg-[#DBEDDB] rounded flex items-center justify-center overflow-hidden mb-3">
                        <img
                            src={item.image}
                            alt={item.name}
                            className="max-h-full max-w-full object-contain"
                        />
                    </div>
                    <Text strong className="text-[13px]">{item.name}</Text><br />
                    <Text type="secondary" className="text-[13px]">${item.price}</Text>
                </div>

                <div className="flex-1">
                    <Form form={form} layout="vertical" onFinish={handleFinish}>
                        <Row gutter={16}>
                            <Col xs={24} sm={12}>
                                <Form.Item label="Recipient Name" name="name" rules={[{ required: true, message: 'Please input recipient name!' }]}>
                                    <Input className="rounded-md" />
                                </Form.Item>
                            </Col>
                            <Col xs={24} sm={12}>
                                <Form.Item
                                    label="Recipient Email (Optional)"
                                    name="email"
                                    rules={[
                                        { type: 'email', message: 'Please input a valid email!' }
                                    ]}
                                >
                                    <Input className="rounded-md" />
                                </Form.Item>
                            </Col>
                        </Row>

                        <Form.Item label="Company (Optional)" name="company">
                            <Input className="rounded-md" />
                        </Form.Item>

                        <Form.Item label="Address Line 1 (Optional)" name="addressLine1">
                            <Input className="rounded-md" />
                        </Form.Item>

                        <Form.Item label="Address Line 2 (Optional)" name="addressLine2">
                            <Input className="rounded-md" />
                        </Form.Item>

                        <Row gutter={16}>
                            <Col xs={24} sm={12}>
                                <Form.Item label="City (Optional)" name="city">
                                    <Input className="rounded-md" />
                                </Form.Item>
                            </Col>
                            <Col xs={24} sm={12}>
                                <Form.Item label="State (Optional)" name="state">
                                    <Input className="rounded-md" />
                                </Form.Item>
                            </Col>
                        </Row>

                        <Row gutter={16}>
                            <Col xs={24} sm={12}>
                                <Form.Item label="Zip Code (Optional)" name="zip">
                                    <Input className="rounded-md" />
                                </Form.Item>
                            </Col>
                            <Col xs={24} sm={12}>
                                <Form.Item label="Country (Optional)" name="country">
                                    <Select placeholder="Select country" className="rounded-md">
                                        <Select.Option value="us">United States</Select.Option>
                                        <Select.Option value="uk">United Kingdom</Select.Option>
                                        <Select.Option value="ca">Canada</Select.Option>
                                    </Select>
                                </Form.Item>
                            </Col>
                        </Row>

                        <div className="flex justify-end gap-3 mt-4 border-t border-zinc-100 pt-6">
                            <Button size="large" onClick={onClose} className="rounded-md flex-1 sm:flex-none">Back</Button>
                            <Button size="large" type="primary" htmlType="submit" className="bg-primary border-none rounded-md flex-1 sm:flex-none text-white hover:text-white!">Confirm Send</Button>
                        </div>
                    </Form>
                </div>
            </div>
        </Modal>
    );
};

export default RecipientFormModal;
