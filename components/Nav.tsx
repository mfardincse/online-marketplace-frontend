import Link from "next/link";

export default function Nav() {
  return (
    <div>
      <br /> <hr />
      <table width="100%" border={1}>
      
      <tbody>
        <tr>
          <td><Link href="/"> &nbsp; &nbsp;Online Shopping Marketplace</Link></td>
          <td><Link href="/register/employee">Employee</Link></td>
          <td><Link href="/manager/registration">Manager</Link></td>
          <td><Link href="/register/member3">Member3</Link></td>
          <td><Link href="/register/member4">Member4</Link></td>
        </tr>
      </tbody>
    </table>
    
    <hr />
    <br />
    </div>
  );
}