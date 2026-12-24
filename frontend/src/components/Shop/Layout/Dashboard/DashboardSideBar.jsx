import { Link } from "react-router-dom";
import { RxDashboard } from "react-icons/rx";
import { FiPackage, FiShoppingBag } from "react-icons/fi";
import { AiOutlineFolderAdd, AiOutlineGif } from "react-icons/ai";
import { MdOutlineLocalOffer } from "react-icons/md";
import { VscNewFile } from "react-icons/vsc";
import { CiMoneyBill, CiSettings } from "react-icons/ci";
import { BiMessageSquareDetail } from "react-icons/bi";
import { HiOutlineReceiptRefund } from "react-icons/hi";

function DashboardSideBar({ active }) {
  return (
    <div className="w-full h-[calc(100vh-80px)] shadow-sm bg-white overflow-y-auto sticky top-0 left-0 z-10">
      {/* Single Item */}
      <div className="w-full flex items-center p-4">
        <Link to={"/dashboard"} className="w-full flex items-center">
          <RxDashboard
            size={30}
            color={`${active === 1 ? "var(--color-accent)" : "var(--color-ink-muted)"}`}
          />
          <h5
            className={`hidden md:block pl-2 text-[18px] font-medium ${active === 1 ? "text-[var(--color-accent)]" : "text-ink-muted"}`}
          >
            Dashboard
          </h5>
        </Link>
      </div>

      <div className="w-full items-center flex p-4">
        <Link to={"/dashboard-orders"} className="w-full flex items-center">
          <FiShoppingBag
            size={30}
            color={`${active === 2 ? "var(--color-accent)" : "var(--color-ink-muted)"}`}
          />
          <h5
            className={`hidden md:block pl-2 text-[18px] font-medium ${active === 2 ? "text-[var(--color-accent)]" : "text-ink-muted"}`}
          >
            All Orders
          </h5>
        </Link>
      </div>

      <div className="w-full items-center flex p-4">
        <Link to={"/dashboard-products"} className="w-full flex items-center">
          <FiPackage
            size={30}
            color={`${active === 3 ? "var(--color-accent)" : "var(--color-ink-muted)"}`}
          />
          <h5
            className={`hidden md:block pl-2 text-[18px] font-medium ${active === 3 ? "text-[var(--color-accent)]" : "text-ink-muted"}`}
          >
            All Products
          </h5>
        </Link>
      </div>

      <div className="w-full items-center flex p-4">
        <Link
          to={"/dashboard-create-product"}
          className="w-full flex items-center"
        >
          <AiOutlineFolderAdd
            size={30}
            color={`${active === 4 ? "var(--color-accent)" : "var(--color-ink-muted)"}`}
          />
          <h5
            className={`hidden md:block pl-2 text-[18px] font-medium ${active === 4 ? "text-[var(--color-accent)]" : "text-ink-muted"}`}
          >
            Create Product
          </h5>
        </Link>
      </div>

      <div className="w-full items-center flex p-4">
        <Link to={"/dashboard-events"} className="w-full flex items-center">
          <MdOutlineLocalOffer
            size={30}
            color={`${active === 5 ? "var(--color-accent)" : "var(--color-ink-muted)"}`}
          />
          <h5
            className={`hidden md:block pl-2 text-[18px] font-medium ${active === 5 ? "text-[var(--color-accent)]" : "text-ink-muted"}`}
          >
            All Events
          </h5>
        </Link>
      </div>

      <div className="w-full items-center flex p-4">
        <Link
          to={"/dashboard-create-event"}
          className="w-full flex items-center"
        >
          <VscNewFile
            size={30}
            color={`${active === 6 ? "var(--color-accent)" : "var(--color-ink-muted)"}`}
          />
          <h5
            className={`hidden md:block pl-2 text-[18px] font-medium ${active === 6 ? "text-[var(--color-accent)]" : "text-ink-muted"}`}
          >
            Create Event
          </h5>
        </Link>
      </div>

      <div className="w-full items-center flex p-4">
        <Link
          to={"/dashboard-withdraw-money"}
          className="w-full flex items-center"
        >
          <CiMoneyBill
            size={30}
            color={`${active === 7 ? "var(--color-accent)" : "var(--color-ink-muted)"}`}
          />
          <h5
            className={`hidden md:block pl-2 text-[18px] font-medium ${active === 7 ? "text-[var(--color-accent)]" : "text-ink-muted"}`}
          >
            Withdraw Money
          </h5>
        </Link>
      </div>

      <div className="w-full items-center flex p-4">
        <Link to={"/dashboard-inbox"} className="w-full flex items-center">
          <BiMessageSquareDetail
            size={30}
            color={`${active === 8 ? "var(--color-accent)" : "var(--color-ink-muted)"}`}
          />
          <h5
            className={`hidden md:block pl-2 text-[18px] font-medium ${active === 8 ? "text-[var(--color-accent)]" : "text-ink-muted"}`}
          >
            Shop Inbox
          </h5>
        </Link>
      </div>

      <div className="w-full items-center flex p-4">
        <Link to={"/dashboard-coupons"} className="w-full flex items-center">
          <AiOutlineGif
            size={30}
            color={`${active === 9 ? "var(--color-accent)" : "var(--color-ink-muted)"}`}
          />
          <h5
            className={`hidden md:block pl-2 text-[18px] font-medium ${active === 9 ? "text-[var(--color-accent)]" : "text-ink-muted"}`}
          >
            Discount Codes
          </h5>
        </Link>
      </div>

      <div className="w-full items-center flex p-4">
        <Link to={"/dashboard-refunds"} className="w-full flex items-center">
          <HiOutlineReceiptRefund
            size={30}
            color={`${active === 10 ? "var(--color-accent)" : "var(--color-ink-muted)"}`}
          />
          <h5
            className={`hidden md:block pl-2 text-[18px] font-medium ${active === 10 ? "text-[var(--color-accent)]" : "text-ink-muted"}`}
          >
            Refunds
          </h5>
        </Link>
      </div>

      <div className="w-full items-center flex p-4">
        <Link to={"/settings"} className="w-full flex items-center">
          <CiSettings
            size={30}
            color={`${active === 11 ? "var(--color-accent)" : "var(--color-ink-muted)"}`}
          />
          <h5
            className={`hidden md:block pl-2 text-[18px] font-medium ${active === 11 ? "text-[var(--color-accent)]" : "text-ink-muted"}`}
          >
            Settings
          </h5>
        </Link>
      </div>
    </div>
  );
}

export default DashboardSideBar;
