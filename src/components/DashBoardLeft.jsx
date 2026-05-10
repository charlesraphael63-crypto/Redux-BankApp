import React from "react";
import SelectOption from "./SelectOption";
import Inputs from "./Inputs";
import TextArea from "./TextArea";
import "../page/Dashboard/css/DashboardStyle.css";
import Button from "./Button";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { transferFunds } from "../redux/usersSlice";
import "./css/ButtonStyle.css";

const DashBoardLeft = () => {
  const { user, fromAccount, setFromAccount } = useContext(AuthContext);
  const users = useSelector((state) => state.users);
  const [recipientInfo, setRecipientInfo] = useState({
    id: 0,
    fullName: "",
    account: "",
  });
  const [recipientAccountNumber, setRecipientAccountNumber] = useState("");
  const [amount, setAmount] = useState(0);
  const [memo, setMemo] = useState("");
  const [accountID, setAccountID] = useState("");
  const dispatch = useDispatch();

  const findUserbyAccountNumber = (accountNumber) => {
    const user = users.find((user) =>
      user.accounts.some((account) => account.accountNumber === accountNumber),
    );
    const accountInfo = user.accounts.find(
      (account) => account.accountNumber === accountNumber,
    );
    setRecipientInfo({
      id: user.id,
      fullName: user.fullName,
      account: accountInfo.name,
    });
  };

  const handleSendFunds = (e) => {
    e.preventDefault();
    dispatch(
      transferFunds({
        userID: user.id,
        senderAccountID: fromAccount.id,
        recipientAccountNumber: recipientAccountNumber,
        reciepientID: recipientInfo.id,
        amount: Number(amount),
        memo: memo,
      }),
    );

    setRecipientAccountNumber("");
    setAmount(0);
    setMemo("");
    setRecipientInfo({
      id: 0,
      fullName: "",
      account: "",
    });
  };

  const getAccountInfo = () => {
    const account = user?.accounts?.find((account) => account.id == accountID);
    setFromAccount(account);
  };

  useEffect(() => {
    getAccountInfo();
  }, [accountID, user]);

  useEffect(() => {
    if (recipientAccountNumber.length === 10) {
      findUserbyAccountNumber(recipientAccountNumber);
    } else if (recipientAccountNumber.length < 10) {
      setRecipientInfo({
        id: 0,
        fullName: "",
        account: "",
      });
    }
  }, [recipientAccountNumber]);

  return (
    <div className="Bank_Form_Wrapper_Left">
      <header>
        <h4>Send Funds</h4>
      </header>
      <form onSubmit={handleSendFunds}>
        <div className={"SelectOption_ClassName_Container"}>
          <label>From Account</label>
          <select
            value={accountID}
            onChange={(e) => setAccountID(e.target.value)}
          >
            <option value="">Select Account</option>
            {user.accounts.map((item, index) => (
              <option value={item.id} key={index}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <div className={"Inputs_className_Container"}>
          <label>Recipient Account Number</label>
          <input
            type={"text"}
            placeholder={"Enter Account Number"}
            value={recipientAccountNumber}
            onChange={(e) => setRecipientAccountNumber(e.target.value)}
          />
        </div>
        <div className="Inputs_className_Container">
          <label>Full Name</label>
          <input
            type={"text"}
            placeholder={"Full Name"}
            value={recipientInfo?.fullName}
            readOnly
          />
        </div>

        <div className="Inputs_className_Container">
          <label>Bank Name</label>
          <input
            type={"text"}
            placeholder={"Bank Name"}
            value={recipientInfo?.account}
            readOnly
          />
        </div>

        <div className="Inputs_className_Container">
          <label>Amount</label>
          <input
            type={"text"}
            placeholder={"Amount"}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>
        <div className="TextArea_ClassName_Container">
          <label>Memo</label>
          <textarea
            placeholder={"Rent, dinner, etc."}
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
          />
        </div>

        <button type="submit" className="Btn Form_Btn">
          Send Fund
        </button>
      </form>
    </div>
  );
};

export default DashBoardLeft;
