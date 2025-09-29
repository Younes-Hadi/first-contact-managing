const Dropdown = () => {
    return(
        <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            More
          </a>
          <ul class="dropdown-menu">
            <li><a className="dropdown-item" href="/contacts/add">Add new contact</a></li>
            <li><a className="dropdown-item" href="https://www.google.com/">Back</a></li>
            <li><a className="dropdown-item" href="https://mail.google.com/mail/u/0/">Contact us</a></li>
          </ul>
        </li>
    )
}

export default Dropdown;