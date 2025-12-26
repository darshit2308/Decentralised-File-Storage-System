// SPDX-License-Identifier: MIT
pragma solidity ^0.8.26;

// Contract to upload a file
contract Upload {
    // Struct to manage file access
    struct Access {
        address user; // Address of the users, with which, we may, or may not share data
        bool permission; // Will tell whether, the user has the permission to access the file or not
    }

    mapping(address => string[]) value; // Mapping between the address of a particular user, 
    mapping(address => mapping(address => bool)) ownership; // mapping between [address1][address2] ,ie, does
    // user1 has access do files of user2 ??
    mapping(address => Access[]) accessList; // List of access permissions for each user | Access[] -> Denotes an array
    mapping(address => mapping(address => bool)) previousData;

    function add(address _user, string memory url) external {// To upload an image
        value[_user].push(url);
    }
    function allow(address _user) external {
        ownership[msg.sender][_user] = true; // The one who calls this function, allows _user to access
        if(previousData[msg.sender][_user]){// if the user is already present in previousData, no need to push in accessList
            for(uint i=0;i<accessList[msg.sender].length;i++){
                if(accessList[msg.sender][i].user == _user){
                    accessList[msg.sender][i].permission = true;
                }
            }
        }
        else {
            accessList[msg.sender].push(Access(_user, true));
            previousData[msg.sender][_user] = true;
        }
    }

    function disallow(address _user) public {
        ownership[msg.sender][_user] = false; // The one who calls this function, disallows _user to access
        if(previousData[msg.sender][_user]){// if the user is already present in previousData, no need to push in accessList
            for(uint i=0;i<accessList[msg.sender].length;i++){
                if(accessList[msg.sender][i].user == _user){
                    accessList[msg.sender][i].permission = false;
                }
            }
        }
    }

    function display(address _user) external view returns(string[] memory){ // To display the images uploaded by the user
        // First check, if the user has the access to view the files of _user
        require(_user == msg.sender || ownership[_user][msg.sender] == true, "You don't have the access to view these files");
        return value[_user];
    }

    function sharAccess() public view returns(Access[] memory){
        // returns the list of users, who have the access to view my files 
        return accessList[msg.sender];
    }
}