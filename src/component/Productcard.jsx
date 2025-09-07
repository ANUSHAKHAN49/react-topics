import { Avatar, Card, Rate } from "antd";
import { SettingOutlined, EditOutlined, EllipsisOutlined } from "@ant-design/icons";

const { Meta } = Card;

const Productcard = ({ data }) => {
  return (
    <div className="p-4">
      <Card
        style={{ width: 300 }}
        cover={<img alt={data.title} src={data.image} />}
        actions={[
          <SettingOutlined key="setting" />,
          <EditOutlined key="edit" />,
          <EllipsisOutlined key="ellipsis" />,
        ]}
      >
        <Meta
          avatar={
            <Avatar src="https://api.dicebear.com/7.x/miniavs/svg?seed=8" />
          }
          title={data.title}
          description={`$${data.price}`}
        />
        <div style={{ marginTop: "10px" }}>
          <Rate disabled defaultValue={Math.round(data.rating?.rate)} />
          <span style={{ marginLeft: "8px" }}>
            ({data.rating?.count} reviews)
          </span>
        </div>
      </Card>
    </div>
  );
};

export default Productcard;
