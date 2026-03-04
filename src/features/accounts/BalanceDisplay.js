import { connect } from "react-redux";
function formatCurrency(value) {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

function BalanceDisplay({ balance }) {
  return <div className="balance">{formatCurrency(balance)}</div>;
}

const mapStateToProps = (state) => {
  return {
    balance: state.accounts.balance,
  };
};

export default connect(mapStateToProps)(BalanceDisplay);
