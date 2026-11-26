import "./Services.css";
import LongBtn from "../Components/Button";

function Services() {
  return (
    <div className="Services-content">
    
      <div className="Btns-container">
        <LongBtn
          name="Accounting Services"
          content={
            <div className="list-content">
              <ul>
                <li>Bookkeeping</li>
                <li>Financial statements</li>
                <li>Preparation of Management statements</li>
                <li>12 Months cashflow forecast</li>
              </ul>
            </div>
          }
        />

        <LongBtn
          name="Bookkeeping Services"
          content={
            <div className="list-content">
              <ul>
                <li>Monthly/ weekly bookkeeping</li>
                <li>Bank reconciliations</li>
                <li>cloud-based accounting solutions</li>
                <li>Budgeting and Forecasting</li>
                <li>Monthly Management Accounting</li>
              </ul>
            </div>
          }
        />

        <LongBtn
          name="CIPC Services"
          content={
            <div className="list-content">
              <ul>
                <li>Company registration</li>
                <li>Company re-instatement</li>
                <li>Annual returns filling</li>
                <li>Beneficial ownership filling</li>
                <li>Director amendments(add/remove directors)</li>
                <li>CSD registration</li>
                <li>CIDB registration</li>
              </ul>
            </div>
          }
        />

        <LongBtn
          name="SARS Services"
          content={
            <div className="list-content">
              <ul>
                <li>VAT registration</li>
                <li>Income tax registration</li>
                <li>Tax compliance</li>
                <li>Tax returns filing</li>
                <li>CSD registration</li>
                <li>CIDB registration</li>
              </ul>
            </div>
          }
        />

        <LongBtn
          name="Liquor License Services"
          content={
            <div className="list-content">
              <ul>
                <li>Liquor license application</li>
                <li>Liquor license renewal</li>
                <li>Liquor license transfer</li>
                <li>Liquor premises extension</li>
              </ul>
            </div>
          }
        />

        <LongBtn
          name="Payroll Services"
          content={
            <div className="list-content">
              <ul>
                <li> Payslip generation</li>
                <li>PAYE calculations</li>
                <li>UIF calculations</li>
                <li>EMP201 submission to SARS</li>
                <li>CSD registration</li>
                <li>CIDB registration</li>
              </ul>
            </div>
          }
        />
      </div>
    </div>
  );
}

export default Services;
