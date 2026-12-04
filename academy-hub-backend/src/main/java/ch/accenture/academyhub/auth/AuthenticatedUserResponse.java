package ch.accenture.academyhub.auth;

import ch.accenture.academyhub.entity.Role;

public record AuthenticatedUserResponse(
        Long id,
        String username,
        String firstName,
        String lastName,
        String fullName,
        Role role,
        String email,
        String location,
        String profession,
        Integer apprenticeshipYear
) {
}