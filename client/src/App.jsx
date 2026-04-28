import { useState, useMemo } from "react";
import Sidebar from "./views/components/Sidebar";
import AreaPage from "./views/areaPage/AreaPage";
import DeviceBoardPage from "./views/deviceBoardPage/DeviceBoardPage";
import {
  useFetchAreaList,
  useSubscribeAreaSensors,
  useCurrentTime,
} from "./controllers/businessUtils/AreaPageHooks";
import {
  useFetchDeviceList,
  useSubscribeDevice,
} from "./controllers/businessUtils/DeviceBoardHooks";

const App = () => {
  const [currentPage, setCurrentPage] = useState("AreaPage");
  const [areasList, setAreasList] = useState([]);
  const [devicesList, setDevicesList] = useState([]);
  const [currentTime, setCurrentTime] = useState(new Date());
  const currentMinutes = useMemo(() => {
    return currentTime.getHours() * 60 + currentTime.getMinutes();
  }, [currentTime]);

  // fetch & mqtt hooks
  useCurrentTime(setCurrentTime);
  useFetchAreaList(setAreasList);
  useSubscribeAreaSensors(areasList, setAreasList);
  useFetchDeviceList(setDevicesList);
  useSubscribeDevice(devicesList, setDevicesList);

  const renderPage = () => {
    switch (currentPage) {
      case "AreaPage":
        return <AreaPage
          areasList={areasList}
          setAreasList={setAreasList}
          currentMinutes={currentMinutes}
          currentTime={currentTime}
        />;
      case "DeviceBoardPage":
        return <DeviceBoardPage
          areasList={areasList}
          currentMinutes={currentMinutes}
          currentTime={currentTime}
          devicesList={devicesList}
          setAreasList={setAreasList}
          setDevicesList={setDevicesList}
        />;
      default:
        return <div>Page not found</div>;
    }
  };

  return (
    <div className="flex bg-gray-100 h-screen overflow-hidden">
      <Sidebar setPage={setCurrentPage} />
      <div className="flex flex-col flex-1">
        <main className="flex-1 overflow-y-auto">{renderPage()}</main>
      </div>
    </div>
  );
};

export default App;
