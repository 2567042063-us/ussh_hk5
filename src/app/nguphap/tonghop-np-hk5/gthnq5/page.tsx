import NguphapLayout from "../../NguphapLayout";
import { DATA_GTHNQ5 } from "../data-gthnq5";
import { GrammarPage } from "../GrammarPage";

export default function TongHop2Page() {
  return (
    <NguphapLayout>
      <GrammarPage
        titleZh="语法"
        title="Tổng hợp NP HK5 — GTHNq5"
        subtitle="GTHNq5 (第一–七课) · 1 ví dụ / điểm lấy từ dữ liệu gthnq5"
        routeSlug="tonghop-np-hk5-gthnq5"
        data={DATA_GTHNQ5}
        footerLabel="Tổng hợp ngữ pháp khẩu ngữ Hán ngữ 5 (nguồn gthnq5)"
        showSourceFilter
        // onOpenMenu={() => setSidebarCollapsed(false)}
      />
    </NguphapLayout>
  );
}
